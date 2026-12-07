import { useEffect, useRef, useState } from "react";
import { ArrowLeft, MoreHorizontal, Paperclip, Send, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import socket from "../socket";

function Chat() {
  const [receiverId, setReceiverId] = useState("");
  const [content, setContent] = useState("");
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const [socketError, setSocketError] = useState("");
  const [currentUserId, setCurrentUserId] = useState(
    () => localStorage.getItem("currentUserId") || ""
  );
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.connect();

    const handleConnect = () => {
      setConnected(true);
      setSocketError("");
    };
    const handleDisconnect = () => setConnected(false);
    const handleConnectError = (error) => {
      setConnected(false);
      setSocketError(error.message || "Socket connection failed");
    };
    const handleReceiveMessage = (message) =>
      setMessages((prev) => [...prev, { ...message, direction: "incoming" }]);

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);
    socket.on("receive_message", handleReceiveMessage);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);
      socket.off("receive_message", handleReceiveMessage);
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (event) => {
    event?.preventDefault();
    if (!receiverId.trim() || !content.trim()) {
      return;
    }

    socket.emit(
      "chat_message",
      { receiverId: receiverId.trim(), content: content.trim() },
      (response) => {
        if (response?.success) {
          setMessages((prev) => [
            ...prev,
            { ...response.message, direction: "outgoing" }
          ]);
          setContent("");
        } else {
          alert(response?.message || "Unable to send message");
        }
      }
    );
  };

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#edf2fb] p-4 md:p-8">
      <section className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_20px_50px_rgba(56,78,120,0.16)]">
        <div className="grid min-h-[620px] grid-cols-1 md:grid-cols-[300px_1fr]">
          <aside className="hidden border-r border-slate-100 bg-[#fbfcff] p-5 md:block">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-xl font-bold text-slate-900">Messages</h1>
              <button className="grid h-9 w-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100" aria-label="More options">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Recipient user ID
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 focus-within:border-indigo-400">
              <UserRound size={16} className="text-slate-400" />
              <input
                type="text"
                placeholder="Enter user ID"
                value={receiverId}
                onChange={(event) => setReceiverId(event.target.value)}
                className="h-11 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none"
              />
            </div>

            <div className="mt-5 rounded-2xl bg-indigo-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-500">
                Your user ID
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <code className="break-all rounded-lg bg-white px-2 py-1 text-xs text-indigo-950">
                  {currentUserId || "Log in to view"}
                </code>
                {currentUserId && (
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(currentUserId)}
                    className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold text-indigo-600 hover:bg-indigo-100"
                  >
                    Copy
                  </button>
                )}
              </div>
              <p className="text-sm font-semibold text-indigo-950">
                {receiverId ? "Direct conversation" : "Choose a recipient"}
              </p>
              <p className="mt-1 text-xs leading-5 text-indigo-700/70">
                Enter the MongoDB user ID of the person you want to message.
              </p>
            </div>
          </aside>

          <div className="flex min-w-0 flex-col bg-white">
            <header className="flex h-[78px] items-center border-b border-slate-100 px-5 md:px-7">
              <button className="mr-3 grid h-9 w-9 place-items-center rounded-full text-slate-500 md:hidden" aria-label="Back">
                <ArrowLeft size={20} />
              </button>
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
                {receiverId ? receiverId.slice(0, 2).toUpperCase() : "C"}
              </div>
              <div className="ml-3">
                <h2 className="text-sm font-bold text-slate-900">
                  {receiverId ? `Chat ${receiverId}` : "New conversation"}
                </h2>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <span className={`h-2 w-2 rounded-full ${connected ? "bg-emerald-500" : "bg-slate-300"}`} />
                  {socketError === "Auth required"
                    ? "Please log in to chat"
                    : socketError || (connected ? "Online" : "Connecting")}
                </div>
              </div>
              {socketError === "Auth required" && (
                <Link
                  to="/login"
                  className="ml-auto rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  Log in
                </Link>
              )}
              <button className="ml-auto grid h-9 w-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100" aria-label="More options">
                <MoreHorizontal size={20} />
              </button>
            </header>

            <div className="md:hidden border-b border-slate-100 px-5 py-3">
              <input
                type="text"
                placeholder="Recipient user ID"
                value={receiverId}
                onChange={(event) => setReceiverId(event.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-indigo-400"
              />
            </div>

            <div className="flex-1 overflow-y-auto bg-[#f8faff] px-5 py-6 md:px-8">
              {messages.length === 0 ? (
                <div className="grid h-full min-h-[430px] place-items-center text-center">
                  <div>
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-indigo-100 text-indigo-600">
                      <Send size={26} />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-800">Start a conversation</h3>
                    <p className="mt-1 max-w-xs text-sm text-slate-500">
                      Add a recipient ID and send your first message.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((message, index) => (
                    <div
                      key={message._id || `${message.content}-${index}`}
                      className={`flex ${message.direction === "outgoing" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                          message.direction === "outgoing"
                            ? "rounded-br-md bg-indigo-600 text-white"
                            : "rounded-bl-md border border-slate-100 bg-white text-slate-700"
                        }`}
                      >
                        {message.content}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            <form onSubmit={sendMessage} className="border-t border-slate-100 p-4 md:px-7 md:py-5">
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-50">
                <button type="button" className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-400 hover:bg-slate-100" aria-label="Attach file">
                  <Paperclip size={18} />
                </button>
                <input
                  type="text"
                  placeholder="Write a message..."
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  className="h-9 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none"
                />
                <button
                  type="submit"
                  disabled={!connected || !receiverId.trim() || !content.trim()}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Chat;