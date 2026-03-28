import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, BookOpen, ChevronLeft, ChevronDown, Sparkles, Target } from 'lucide-react';
import { ROADMAP_DATA } from '../data/roadmapData';
import { IMPORTANT_TOPICS_DATA } from '../data/importantTopicsData';

interface RoadmapsProps {
  onBack: () => void;
}

export default function Roadmaps({ onBack }: RoadmapsProps) {
  const [activeTab, setActiveTab] = useState<'roadmaps' | 'topics'>('roadmaps');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-4xl mx-auto py-20 px-6 space-y-12"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-5xl font-bold italic text-white flex items-center gap-4">
          Roadmaps & Topics 🗺️
        </h2>
        <button onClick={onBack} className="text-zinc-500 hover:text-white italic flex items-center gap-2">
          <ChevronLeft size={20} /> Back
        </button>
      </div>

      <div className="flex gap-4 p-1 bg-zinc-900 rounded-2xl border border-zinc-800">
        <button 
          onClick={() => setActiveTab('roadmaps')}
          className={`flex-1 py-3 rounded-xl font-bold italic transition-all flex items-center justify-center gap-2 ${
            activeTab === 'roadmaps' ? 'bg-purple-600 text-white' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Map size={20} /> Course Roadmaps
        </button>
        <button 
          onClick={() => setActiveTab('topics')}
          className={`flex-1 py-3 rounded-xl font-bold italic transition-all flex items-center justify-center gap-2 ${
            activeTab === 'topics' ? 'bg-purple-600 text-white' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <BookOpen size={20} /> Important Topics
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'roadmaps' ? (
          <motion.div 
            key="roadmaps"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {ROADMAP_DATA.map(roadmap => (
              <div key={roadmap.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
                <button 
                  onClick={() => setExpandedId(expandedId === roadmap.id ? null : roadmap.id)}
                  className="w-full p-8 flex justify-between items-center hover:bg-zinc-800 transition-colors"
                >
                  <span className="text-2xl font-bold italic text-white flex items-center gap-3">
                    <Target className="text-purple-400" /> {roadmap.course}
                  </span>
                  <ChevronDown className={`transition-transform ${expandedId === roadmap.id ? 'rotate-180' : ''}`} />
                </button>
                {expandedId === roadmap.id && (
                  <div className="px-8 pb-8 space-y-8">
                    <div className="relative pl-8 space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-600/30">
                      {roadmap.steps.map((step, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[27px] top-1 w-4 h-4 rounded-full bg-purple-600 border-4 border-black" />
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <h4 className="text-xl font-bold italic text-white">{step.title}</h4>
                              <span className="text-zinc-500 text-sm italic">{step.duration}</span>
                            </div>
                            <p className="text-zinc-400 italic">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="topics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {IMPORTANT_TOPICS_DATA.map((subject, idx) => (
              <div key={idx} className="space-y-6">
                <h3 className="text-3xl font-bold italic text-white border-l-4 border-purple-600 pl-4">
                  {subject.subject}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {subject.topics.map((topic, tIdx) => (
                    <div key={tIdx} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xl font-bold italic text-white">{topic.title}</h4>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold italic ${
                          topic.importance === 'High' ? 'bg-red-900/30 text-red-400' : 
                          topic.importance === 'Medium' ? 'bg-yellow-900/30 text-yellow-400' : 
                          'bg-blue-900/30 text-blue-400'
                        }`}>
                          {topic.importance} Importance
                        </span>
                      </div>
                      <p className="text-zinc-500 italic">{topic.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
