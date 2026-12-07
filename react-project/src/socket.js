import { io } from "socket.io-client"

const socket = io("http://localhost:3000", {
    autoConnect: false,
    withCredentials: true,
    auth: (callback) => {
        callback({
            token: localStorage.getItem("authToken")
        })
    }
})

export default socket