
import { useEffect, useState } from "react";
import socket from "../socket";

const SendMessage = () => {

    const [message, setMessage] = useState("");
    const [receivedMessages, setReceivedMessages] = useState([]);

    useEffect(() => {

        const handleReceiveMessage = (msg) => {
            console.log("Frontend received:", msg);

            setReceivedMessages((prevMessages) => [
                ...prevMessages,
                msg
            ]);
        };

        socket.on("receive_message", handleReceiveMessage);

        socket.connect();

        return () => {
            socket.off("receive_message", handleReceiveMessage);
            socket.disconnect();
        };

    }, []);

    const sendMessage = (e) => {
        e.preventDefault();

        if (message.trim() === "") return;

        socket.emit("send_message", message);

        setMessage("");
    };

    return (
        <div className="max-w-lg mx-auto p-5 border rounded-lg">

            <h2 className="text-xl font-bold mb-4">
                Socket Chat
            </h2>

            <form onSubmit={sendMessage} className="flex gap-2">

                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message"
                    className="border p-2 rounded flex-1"
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Send
                </button>

            </form>

            <h3 className="font-bold mt-5 mb-3">
                Received Messages
            </h3>

            {receivedMessages.length === 0 ? (
                <p>No messages yet</p>
            ) : (
                receivedMessages.map((msg, index) => (
                    <div
                        key={index}
                        className="bg-gray-100 text-black p-3 rounded mb-2"
                    >
                        {msg}
                    </div>
                ))
            )}

        </div>
    );
};

export default SendMessage;
