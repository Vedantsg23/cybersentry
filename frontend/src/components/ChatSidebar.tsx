"use client";

import { useState } from "react";
import { MessageSquare, Send, Bot } from "lucide-react";
import axios from "axios";

export default function ChatSidebar() {
  const [messages, setMessages] = useState<{role: "user" | "ai", text: string}[]>([
    { role: "ai", text: "Hello! I am CyberSentry AI. How can I assist with your investigation today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/api/chat", {
        message: userMsg,
        context: "The user is currently viewing the SOC dashboard."
      });
      setMessages(prev => [...prev, { role: "ai", text: res.data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "ai", text: "Error connecting to AI Engine." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-80 ml-8 glass-panel border border-slate-700 rounded-xl flex flex-col h-[calc(100vh-4rem)] sticky top-8">
      <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex items-center gap-3 rounded-t-xl">
        <div className="p-2 bg-primary/20 rounded-lg border border-primary/30">
          <Bot className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Ask CyberSentry</h3>
          <p className="text-xs text-green-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Online</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-xl text-sm ${m.role === 'user' ? 'bg-primary/20 text-white border border-primary/30 rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-700 p-3 rounded-xl rounded-bl-none text-slate-400 text-sm flex items-center gap-2">
              <span className="animate-pulse">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={sendMessage} className="p-4 border-t border-slate-700 bg-slate-800/30 rounded-b-xl flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a threat..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 text-white"
        />
        <button type="submit" disabled={loading} className="p-2 bg-primary text-black rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
