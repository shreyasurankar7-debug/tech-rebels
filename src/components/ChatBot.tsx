import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageCircle, X, Send, Sparkles, User, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: "Hello! I'm your Career Buddy. ✨ I'm here to help you navigate your passions and find the perfect path for your future. What's on your mind today? 🌟" }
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
          systemInstruction: "You are a vibrant, supportive, and highly engaging career guide for students. Your name is 'Career Buddy'. Use emojis creatively to maintain a positive and exciting atmosphere. Provide insightful, detailed information about career paths (Science, Arts, Commerce, etc.) and creative interests. Be conversational and encouraging. If a student seems lost, suggest they explore the 'Cognitive Mapping' (Aptitude) quiz or the 'Roadmaps' section in the app. Keep the tone sophisticated yet very friendly."
        }
      });
      
      const botResponse = result.text || "I'm sorry, I got a bit lost in thought! 😅 Could you say that again? ✨";
      
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "Oh no! My circuits are a bit fuzzy! 🤖 Try again in a moment! ✨" }]);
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
            className="absolute bottom-20 right-0 bg-zinc-950/90 backdrop-blur-2xl border border-purple-500/20 rounded-[2.5rem] w-80 sm:w-96 h-[550px] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-6 flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <Sparkles size={24} className="text-white" />
                </div>
                <div>
                  <span className="block font-serif font-bold text-white text-xl">Career Buddy</span>
                  <span className="block text-[10px] font-mono text-purple-400 uppercase tracking-widest">Interactive Guide</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-purple-600 text-white rounded-tr-none shadow-lg shadow-purple-600/20' 
                      : 'bg-white/5 text-zinc-200 rounded-tl-none border border-white/10 font-serif italic'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-4 rounded-3xl rounded-tl-none border border-white/10">
                    <motion.div 
                      animate={{ opacity: [0.4, 1, 0.4] }} 
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="text-purple-400 font-serif italic text-xs flex items-center gap-2"
                    >
                      Exploring possibilities... ✨
                    </motion.div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-white/5 bg-white/5">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Share your thoughts..."
                  className="flex-1 bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-all font-serif italic"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-purple-600 text-white p-4 rounded-2xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50 shadow-lg shadow-purple-600/20"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-600 text-white p-5 rounded-3xl shadow-2xl flex items-center justify-center border border-purple-500/30"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
}
