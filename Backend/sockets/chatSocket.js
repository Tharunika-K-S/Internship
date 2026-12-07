const jwt=require('jsonwebtoken')
const cookie=require('cookie')
const mongoose=require('mongoose')
const Message=require('../models/Message')
const User=require('../models/User')

const initializeChatSocket=(io)=>{
    io.use((socket,next)=>{
        try{
             const cookieHeader=socket.request.headers.cookie||"";
             const cookies=cookie.parse(cookieHeader)
             const token=cookies.token || socket.handshake.auth?.token
             if(!token){
                return next(new Error("Auth required"))
             }
             const decoded=jwt.verify(token,process.env.JWT_SECRET)
             socket.userId=decoded.id;
             next()

        }catch(error){
           next(new Error("invalid token"))
        }
    })
    io.on("connection",(socket)=>{
        socket.join(`user:${socket.userId}`)
        socket.on('chat_message',async(data,callback)=>{
            try{
                const{receiverId,content}=data
                if (!receiverId || !content?.trim()) {
                    return callback?.({success:false,message:"Receiver and message are required"})
                }
                if (!mongoose.isValidObjectId(receiverId)) {
                    return callback?.({success:false,message:"Invalid receiver user ID"})
                }
                const receiverExists=await User.exists({_id:receiverId})
                if (!receiverExists) {
                    return callback?.({success:false,message:"Receiver user not found"})
                }
                const message=await Message.create({
                    sender:socket.userId,
                    receiver:receiverId,
                    content:content.trim()
                })
                io.to(`user:${receiverId}`).emit('receive_message',message)
                callback?.({success:true,message})
            }catch(error){
                callback?.({success:false,message:error.message || "Unable to send message"})
            }
        })
        socket.on('disconnect',()=>{
            console.log('user disconnected');
        })
    })
}
module.exports=initializeChatSocket