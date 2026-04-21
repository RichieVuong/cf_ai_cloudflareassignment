import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader2, Search, FileText, Zap } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const socketRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Connect to the Research Agent
    // Using a fixed ID for the demo
    const agentId = 'global-researcher';
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.hostname === 'localhost' ? 'localhost:8787' : window.location.host;
    const wsUrl = `${protocol}//${host}/agent/${agentId}`;

    const socket = new WebSocket(wsUrl);
    socketRef.current = socket;

    socket.onopen = () => {
      setIsConnected(true);
      console.log('Connected to Agent');
    };

    socket.onmessage = (event) => {
      setIsTyping(false);
      const data = event.data;
      setMessages((prev) => [...prev, { role: 'assistant', content: data }]);
    };

    socket.onclose = () => {
      setIsConnected(false);
      console.log('Disconnected from Agent');
    };

    return () => socket.close();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !socketRef.current) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    socketRef.current.send(userMessage);
    setInput('');
    setIsTyping(true);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-orange-500/30">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500 rounded-lg shadow-lg shadow-orange-500/20">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Research Agent
              </h1>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
                  {isConnected ? 'Connected to Edge' : 'Connecting...'}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-4 text-xs font-medium text-slate-400">
            <div className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-orange-500" />
              Llama 3.3
            </div>
            <div className="flex items-center gap-1">
              <Search className="w-3 h-3 text-blue-500" />
              Workflows
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 pb-32">
        {messages.length === 0 && (
          <div className="text-center py-20 space-y-6">
            <div className="inline-block p-4 bg-slate-800/50 rounded-2xl border border-slate-700 backdrop-blur-sm">
              <FileText className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-white">How can I help you today?</h2>
              <p className="text-slate-400 mt-2 max-w-md mx-auto">
                I can chat with you normally, or trigger a deep research workflow to generate comprehensive reports on any topic.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
              <button 
                onClick={() => setInput('Research the current state of Solid-State Batteries')}
                className="p-4 bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700 rounded-xl text-left transition-all"
              >
                <div className="text-sm font-semibold text-orange-400 mb-1">Deep Research</div>
                <div className="text-xs text-slate-500">Analyze solid-state battery tech and market.</div>
              </button>
              <button 
                onClick={() => setInput('Give me a brief overview of Cloudflare Workers')}
                className="p-4 bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700 rounded-xl text-left transition-all"
              >
                <div className="text-sm font-semibold text-blue-400 mb-1">Quick Overview</div>
                <div className="text-xs text-slate-500">Explain the core concepts of Workers.</div>
              </button>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role !== 'user' && (
                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-orange-500 text-white rounded-tr-none' 
                  : 'bg-slate-800/80 border border-slate-700 rounded-tl-none backdrop-blur-sm'
              }`}>
                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </div>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-slate-300" />
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-2xl rounded-tl-none backdrop-blur-sm">
                <Loader2 className="w-5 h-5 animate-spin text-slate-500" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0f172a] via-[#0f172a] to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask for research or start a report..."
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-white placeholder:text-slate-600"
            />
            <button
              onClick={sendMessage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-orange-500 hover:bg-orange-400 text-white rounded-xl transition-colors shadow-lg shadow-orange-500/20"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-600 mt-3 uppercase tracking-[0.2em]">
            Powered by Cloudflare Workers AI & Durable Objects
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
