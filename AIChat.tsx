
import React, { useState, useRef, useEffect } from 'react';
import { getCoachingChat } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "I am your Elite Coach. Tell me your goals, and I'll find you the perfect strategy using real-time data. No excuses. Let's work!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getCoachingChat(messages, input);
      setMessages(prev => [...prev, { role: 'model', content: response.text, urls: response.urls }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Systems overloaded by intensity. Try again, champion." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] glass rounded-3xl overflow-hidden border border-white/10">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 ${
              msg.role === 'user' 
                ? 'bg-red-600 text-white shadow-lg' 
                : 'glass bg-white/5 border border-white/10'
            }`}>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              {msg.urls && msg.urls.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/10 space-y-2">
                  <p className="text-[10px] uppercase font-bold text-slate-500">Coaching Sources</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.urls.map((link, i) => (
                      <a 
                        key={i} 
                        href={link.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-[11px] bg-slate-900/50 hover:bg-slate-800 text-red-400 px-2 py-1 rounded border border-red-900/30 transition-colors"
                      >
                        {link.title || 'Source'}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="glass bg-white/5 border border-white/10 p-4 rounded-2xl animate-pulse">
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-600 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-slate-600 animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 rounded-full bg-slate-600 animate-bounce [animation-delay:-0.3s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 bg-slate-900/80 border-t border-white/10">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask your Elite Coach anything..."
            className="flex-1 bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-1 focus:ring-red-600"
          />
          <button 
            onClick={sendMessage}
            disabled={isLoading}
            className="w-14 h-14 rounded-2xl crimson-gradient flex items-center justify-center siuuu-btn shadow-lg disabled:opacity-50"
          >
            <i className="fa-solid fa-paper-plane text-white"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
