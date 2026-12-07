
import { useEffect, useState } from "react";
import socket from "../socket";

const SocketDemo = () => {

    const [message, setMessage] = useState("");
    const [receivedMessages, setReceivedMessages] = useState([]);

    useEffect(() => {

        // Connected event
        const handleConnect = () => {
            console.log("Connected to server");
            console.log("Socket ID:", socket.id);
        };

        // Disconnected event
        const handleDisconnect = () => {
            console.log("Disconnected from server");
        };

        // Welcome message
        const handleWelcome = (msg) => {
            console.log("Server:", msg);
        };

        // Receive message
        const handleReceiveMessage = (msg) => {
            console.log("Received message:", msg);

            setReceivedMessages((prev) => [...prev, msg]);
        };

        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);
        socket.on("welcome", handleWelcome);
        socket.on("receive_message", handleReceiveMessage);

        // Connect to backend
        socket.connect();

        return () => {
            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);
            socket.off("welcome", handleWelcome);
            socket.off("receive_message", handleReceiveMessage);

            socket.disconnect();
        };

    }, []);

    // Send message
    const sendMessage = (e) => {

        e.preventDefault();

        if (message.trim() === "") {
            alert("Please enter a message");
            return;
        }

        socket.emit("send_message", message);

        setMessage("");
    };

    return (
        <div className="max-w-xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-4">
                Socket.IO Demo
            </h1>

            <p className="mb-4 text-gray-600">
                Socket connection testing
            </p>

            <form onSubmit={sendMessage} className="flex gap-2">

                <input
                    type="text"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1 border rounded-md p-2"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md"
                >
                    Send Message
                </button>

            </form>

            <div className="mt-6">

                <h2 className="text-lg font-bold mb-3">
                    Received Messages:
                </h2>

                {receivedMessages.length === 0 ? (

                    <p className="text-gray-500">
                        No messages received yet.
                    </p>

                ) : (

                    receivedMessages.map((msg, index) => (

                        <div
                            key={index}
                            className="bg-gray-100 border rounded-md p-3 mb-2"
                        >
                            {msg}
                        </div>

                    ))

                )}

            </div>

        </div>
    );
};

export default SocketDemo;
