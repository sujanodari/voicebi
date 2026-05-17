import React, { useState, useEffect } from 'react';
import { Mic2, Send, Paperclip, Activity, Globe2, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function VoiceWorkspace() {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string, type?: 'text' | 'visual' }[]>([
    { role: 'ai', content: 'Hello! I am your Voice BI assistant. How can I help you explore your business data today?' }
  ]);

  const handleSend = () => {
    if (!query.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: query }]);
    setQuery('');

    // Simulate AI thinking and response
    setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      let response = "I've analyzed your inventory logs. What else would you like to know?";
      
      if (lowerQuery.includes('size')) {
        response = "Yes, size 42 is available. We currently have 3 units remaining in the black variant.";
      } else if (lowerQuery.includes('dekhau') || lowerQuery.includes('summary')) {
        response = "Total sales for today: रू 45,200. Growth is up by 12% compared to yesterday.";
      }

      setMessages(prev => [...prev, { role: 'ai', content: response }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-[#EBEBE9] overflow-hidden shadow-sm">
      {/* Header */}
      <div className="px-6 py-3 border-b border-[#F1F1EF] flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-[#A1A09A]">Conversational AI Workspace</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#F1F1EF] rounded text-[8px] font-bold text-[#6A6965] uppercase tracking-wider">
            RAG Pipeline: Active
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "flex group max-w-[85%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                msg.role === 'user' ? "ml-3 bg-black border-black" : "mr-3 bg-white border-[#E5E5E5]"
              )}>
                {msg.role === 'user' ? (
                  <span className="text-[10px] font-bold text-white uppercase">Me</span>
                ) : (
                  <Mic2 size={14} className="text-black" />
                )}
              </div>
              <div className={cn(
                "px-4 py-2.5 rounded-2xl text-[13px] leading-relaxed",
                msg.role === 'user' 
                  ? "bg-[#F9F9F8] text-[#37352F] rounded-tl-none border border-[#EBEBE9]" 
                  : "bg-white text-[#37352F] rounded-tr-none border border-[#EBEBE9] shadow-sm"
              )}>
                <span className={cn(
                  "block text-[9px] font-bold uppercase mb-1 tracking-tighter",
                  msg.role === 'user' ? "text-[#A1A09A]" : "text-blue-500"
                )}>
                  {msg.role === 'user' ? 'User' : 'Voice BI Agent'}
                </span>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Waveform Visualization (Simulated) */}
      {isListening && (
        <div className="h-12 bg-[#F1F1EF] border-y border-[#EBEBE9] flex items-center justify-center gap-1">
          {[...Array(24)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: [4, Math.random() * 20 + 4, 4] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.04 }}
              className="w-0.5 bg-[#37352F]/40 rounded-full"
            />
          ))}
        </div>
      )}

      {/* Input Area */}
      <div className="p-6 pt-4 border-t border-[#F1F1EF]">
        <div className="relative group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your business data..."
            className="w-full bg-[#F1F1EF] border border-[#EBEBE9] rounded-full pl-6 pr-24 py-3 text-sm text-[#37352F] focus:outline-none focus:ring-1 focus:ring-black/5 transition-all shadow-inner placeholder:text-[#A1A09A]"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            <button 
              onClick={() => setIsListening(!isListening)}
              className={cn(
                "p-1.5 rounded-full transition-all",
                isListening ? "bg-red-500 text-white" : "text-[#A1A09A] hover:text-[#37352F] hover:bg-[#E8E8E6]"
              )}
            >
              <Mic2 size={18} />
            </button>
            <button 
              onClick={handleSend}
              className="p-1.5 bg-[#37352F] text-white rounded-full hover:bg-black transition-all shadow-sm"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-4 text-[10px] text-[#A3A3A3] font-medium tracking-tight px-1">
          <div className="flex items-center gap-1 bg-[#F5F5F5] px-1.5 py-0.5 rounded uppercase">
            <Languages size={10} /> English / Nepali Support
          </div>
          <div className="flex items-center gap-1 uppercase">
            ⌘ + ENTER TO SEND
          </div>
        </div>
      </div>
    </div>
  );
}
