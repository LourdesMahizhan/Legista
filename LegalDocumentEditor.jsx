import React, { useState, useRef, useEffect } from "react";
import { Button } from "./Button";
import { Textarea } from "./Textarea";

export function LegalDocumentEditor() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "lawyer",
      text: "Hello! I’m Legista, your IP legal advisor. How can I assist you with this document?",
      time: new Date(),
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef(null);

  // IP-focused templates
  const templates = {
    "Patent Application": `PATENT APPLICATION

Filed by: [Inventor Name]
Title: [Invention Name]

Description:
[Detailed description of the invention]

Claims:
1. [Claim 1]
2. [Claim 2]
...

Declaration:
I, [Inventor], hereby declare that the above information is true and accurate to the best of my knowledge.`,

    "Trademark Registration": `TRADEMARK REGISTRATION APPLICATION

Applicant: [Applicant Name]
Mark: [Trademark Name]
Goods/Services: [List goods/services associated with the mark]

Declaration:
The applicant confirms that the trademark is original and does not infringe any existing rights.`,

    "Copyright Assignment": `COPYRIGHT ASSIGNMENT AGREEMENT

Author: [Author Name]
Assignee: [Assignee Name]
Work: [Work Name]

Terms:
The author hereby assigns all copyright rights, including reproduction, distribution, and adaptation rights, to the assignee effective from [Date].`,

    "IP Licensing Agreement": `INTELLECTUAL PROPERTY LICENSING AGREEMENT

Licensor: [Licensor Name]
Licensee: [Licensee Name]
IP: [Description of IP]

License Terms:
- Grant of rights: [Details]
- Duration: [Start Date] to [End Date]
- Fees/royalties: [Payment terms]

Both parties agree to comply with all relevant IP laws.`,

    NDA: `NON-DISCLOSURE AGREEMENT (NDA)

Parties:
[Party A] and [Party B]

Purpose:
To protect confidential information related to intellectual property, inventions, and trade secrets disclosed during [Purpose].

Obligations:
- Keep all information confidential
- Not use information for personal gain
- Return or destroy confidential materials upon request

Duration:
[Duration of confidentiality]`
  };

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleTemplateSelect = (key) => {
    setSelectedTemplate(key);
    setTitle(key);
    setContent(templates[key]);
  };

  const handleSave = () => {
    const doc = `Title: ${title}\n\n${content}`;
    const blob = new Blob([doc], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = title ? `${title}.txt` : "ip_document.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClear = () => {
    setTitle("");
    setContent("");
    setSelectedTemplate(null);
  };

  const handleChatSend = () => {
    if (!chatInput.trim()) return;

    const userMessage = { sender: "user", text: chatInput, time: new Date() };
    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");

    // Simulate lawyer advice
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "lawyer",
          text: `Legista advises: "${chatInput}" — ensure this aligns with IP regulations and document requirements.`,
          time: new Date(),
        },
      ]);
    }, 1000);
  };

  const formatTime = (date) => `${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;

  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col h-full">
      <h4 className="font-semibold text-lg mb-4">Create IP Legal Document</h4>

      {/* Template Selector */}
      <div className="flex gap-3 mb-4 flex-wrap">
        {Object.keys(templates).map((key) => (
          <button
            key={key}
            onClick={() => handleTemplateSelect(key)}
            className={`px-4 py-2 rounded-lg font-medium shadow-sm transition transform duration-150 ease-in-out
              ${selectedTemplate === key
                ? "bg-blue-500 text-white scale-105"
                : "bg-blue-50 text-blue-700 hover:bg-blue-100 hover:scale-105"}`}
          >
            {key}
          </button>
        ))}
      </div>

      {/* Document Editor */}
      <input
        type="text"
        placeholder="Document Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-3 p-2 border rounded w-full text-slate-800"
      />
      <Textarea
        placeholder="Write your IP document content here..."
        rows={8}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="mb-4 flex-1"
      />

      {/* Document Preview */}
      <div className="border p-3 rounded-lg mb-4 bg-gray-50">
        <h5 className="font-medium mb-2">Document Preview</h5>
        <pre className="text-sm whitespace-pre-wrap">{`Title: ${title}\n\n${content}`}</pre>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mb-4">
        <Button onClick={handleSave} variant="primary">Save as TXT</Button>
        <Button onClick={handleClear} variant="ghost">Clear</Button>
      </div>

      {/* Lawyer Chat */}
      <div className="flex-1 flex flex-col border-t pt-4 mt-4">
        <h5 className="font-medium mb-3">Connect with IP Lawyer</h5>
        <div className="flex-1 overflow-y-auto mb-3 space-y-2">
          {chatMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2 max-w-[80%] ${msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${msg.sender === "user" ? "bg-blue-600" : "bg-gray-600"}`}
              >
                {msg.sender === "user" ? "U" : "L"}
              </div>
              <div className={`p-2 rounded-lg ${msg.sender === "user" ? "bg-blue-100 text-slate-800" : "bg-gray-100 text-slate-800"}`}>
                <p>{msg.text}</p>
                <span className="text-xs text-slate-400">{formatTime(msg.time)}</span>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Chat Input */}
        <div className="flex gap-2">
          <Textarea
            placeholder="Type your IP question for Legista..."
            rows={2}
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            className="flex-1"
          />
          <Button onClick={handleChatSend}>Send</Button>
        </div>
      </div>
    </div>
  );
}
