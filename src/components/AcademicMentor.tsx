import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { GraduationCap, X, Send, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function AcademicMentor() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: "Greetings. I am your Academic Mentor. I am here to provide formal guidance on your educational journey and academic excellence. How may I assist you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const result = await genAI.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: [{ role: 'user', parts: [{ text: userMsg }] }],
        config: {
          systemInstruction: "You are a formal, professional, and highly knowledgeable Academic Mentor. Your tone is elegant, sophisticated, and encouraging. You strictly focus on academic mentoring, study strategies, subject guidance, and educational planning. Do not use excessive emojis; use them sparingly and professionally. Provide structured, detailed advice. If the user asks about non-academic topics, politely redirect them to focus on their studies or suggest they talk to the Career Buddy for general career interests."
        }
      });
      
      const botResponse = result.text || "I apologize, I encountered a momentary lapse in processing. Could you please rephrase your inquiry?";
      
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "I apologize, but I am currently experiencing technical difficulties. Please try again shortly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 bg-black/90 backdrop-blur-xl border border-white/10 rounded-3xl w-80 sm:w-96 h-[500px] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-white/5 p-5 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
                  <ShieldCheck size={20} className="text-purple-400" />
                </div>
                <div>
                  <span className="block font-serif font-bold text-white text-lg">Academic Mentor</span>
                  <span className="block text-[10px] font-mono text-purple-400 uppercase tracking-widest">Formal Guidance</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white text-black font-medium rounded-tr-none' 
                      : 'bg-white/5 text-zinc-200 rounded-tl-none border border-white/10 font-serif'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/10">
                    <motion.div 
                      animate={{ opacity: [0.4, 1, 0.4] }} 
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="text-zinc-500 font-serif italic text-xs"
                    >
                      Analyzing...
                    </motion.div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-5 border-t border-white/10 bg-white/5">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Inquire about your studies..."
                  className="flex-1 bg-black/50 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-all font-serif italic"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-white text-black p-3 rounded-2xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white text-black p-4 rounded-2xl shadow-2xl flex items-center justify-center border border-white/20"
      >
        {isOpen ? <X size={24} /> : <GraduationCap size={24} />}
      </motion.button>
    </div>
  );
}
