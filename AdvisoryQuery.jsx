import React, { useState, useEffect, useRef } from "react";
import { Button } from "./Button";
import { Textarea } from "./Textarea";
import { UserCircleIcon } from "lucide-react"; // Inbuilt lawyer icon

export function AdvisoryQuery() {
  const [messages, setMessages] = useState([
    {
      sender: "lawyer",
      text: "Hello! I’m Legista, your legal advisor. How can I help you today?",
      time: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatTime = (date) =>
    `${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;

  const handleAsk = () => {
    if (!input.trim()) return;

    const userInput = input;
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userInput, time: new Date() },
    ]);
    setInput("");

    // Simulate lawyer response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "lawyer",
          text: `Legista says: "${userInput}" — here’s some advice.`,
          time: new Date(),
        },
      ]);
    }, 1000);
  };

  const handleClear = () => {
    setMessages([
      {
        sender: "lawyer",
        text: "Hello! I’m Legista, your legal advisor. How can I help you today?",
        time: new Date(),
      },
    ]);
    setInput("");
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col h-full">
      <h4 className="font-semibold text-lg mb-2">Advisory Quick Query</h4>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto mb-3 space-y-2">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2 max-w-[80%] ${
              msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"
            }`}
          >
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full flex items-center justify-center">
              {msg.sender === "user" ? (
                <div className="bg-blue-600 w-full h-full flex items-center justify-center text-white font-bold">
                  U
                </div>
              ) : (
                <UserCircleIcon className="w-6 h-6 text-gray-700" />
              )}
            </div>

            {/* Message Bubble */}
            <div
              className={`p-2 rounded-lg ${
                msg.sender === "user"
                  ? "bg-blue-100 text-slate-800"
                  : "bg-gray-100 text-slate-800"
              }`}
            >
              <p>{msg.text}</p>
              <span className="text-xs text-slate-400">{formatTime(msg.time)}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="flex gap-2">
        <Textarea
          placeholder="Type your question for Legista..."
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1"
        />
        <Button onClick={handleAsk}>Ask</Button>
        <Button variant="ghost" onClick={handleClear}>
          Clear
        </Button>
      </div>
    </div>
  );
}
