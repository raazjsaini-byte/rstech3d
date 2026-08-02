import React, { useState } from 'react';
import { Sparkles, MessageSquare, Send, X, Bot, User, Phone, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

export const AIConsultantDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Hi! 👋 I am Rajveer Saini's AI Project Advisor (@rs.tech3d). Ask me anything about our 3D web development services, portfolio packages, delivery timelines, or estimated pricing!",
    },
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/consult-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { sender: 'ai', text: data.reply || "For direct project quotes, call Rajveer Saini at 7014895683!" }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: "I couldn't process that right now, but you can talk directly to Rajveer Saini at +91 7014895683 on Call or WhatsApp!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="btn-ai-consultant-trigger"
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-3.5 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-2xl shadow-cyan-500/40 hover:scale-105 transition-all flex items-center space-x-2 border border-cyan-400/40"
        >
          <Bot className="w-6 h-6 animate-pulse" />
          <span className="hidden md:inline font-bold text-xs pr-1">Ask AI Advisor</span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-slate-950 animate-ping" />
        </button>
      </div>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[92vw] sm:w-[380px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[520px] backdrop-blur-2xl">
          
          {/* Header */}
          <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-purple-600 p-[1.5px]">
                <div className="w-full h-full bg-slate-950 rounded-[9px] flex items-center justify-center text-cyan-400 font-bold text-xs">
                  <Bot className="w-4 h-4" />
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center space-x-1">
                  <span>RS.TECH3D AI Advisor</span>
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                </h4>
                <p className="text-[10px] text-slate-400">Powered by Gemini AI • Rajveer Saini</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Contact Header Bar */}
          <div className="bg-emerald-950/40 px-4 py-2 border-b border-emerald-500/20 flex items-center justify-between text-[11px] font-mono text-emerald-300">
            <span>Direct Call: 7014895683</span>
            <a href={`tel:${PERSONAL_INFO.phone}`} className="font-bold underline text-emerald-400">
              Call Now
            </a>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-cyan-600 text-white rounded-br-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-900 border border-slate-800 text-slate-400 px-3 py-2 rounded-2xl text-xs flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                  <span>Consulting Rajveer's database...</span>
                </div>
              </div>
            )}
          </div>

          {/* Direct WhatsApp Callout */}
          <div className="px-3 py-1.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[10px]">
            <span className="text-slate-400">Want direct response from Rajveer?</span>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 font-bold hover:underline flex items-center space-x-1"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about 3D sites, portfolios, or pricing..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
