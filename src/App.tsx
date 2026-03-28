import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronDown, 
  ChevronLeft,
  GraduationCap, 
  Heart, 
  BrainCircuit, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Map, 
  ClipboardCheck 
} from 'lucide-react';
import { ACADEMIC_DATA, INTERESTS_DATA } from './data/careerData';
import { Slide, AcademicLevel, Stream, CareerOption, QuizQuestion } from './types';
import ChatBot from './components/ChatBot';
import AcademicMentor from './components/AcademicMentor';
import Quiz from './components/Quiz';
import SmartTimetable from './components/SmartTimetable';
import Roadmaps from './components/Roadmaps';
import MockTests from './components/MockTests';
import { Star, DollarSign, BarChart3, Info, Layers, GraduationCap as GradIcon, BookOpen, TrendingUp, HelpCircle, Trophy, PieChart } from 'lucide-react';
import { CAREER_DISCOVERY_QUIZ } from './data/quizData';

export default function App() {
  const [slide, setSlide] = useState<Slide>('landing');
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel | null>(null);
  const [stream, setStream] = useState<Stream | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [quizStream, setQuizStream] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<CareerOption | null>(null);
  const [discoveryAnswers, setDiscoveryAnswers] = useState<Record<number, string>>({});
  const [currentDiscoveryIndex, setCurrentDiscoveryIndex] = useState(0);
  const [discoveryResult, setDiscoveryResult] = useState<{ category: string; score: number; why: string } | null>(null);

  const toggleDropdown = (id: string) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const renderLanding = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen text-center p-6 space-y-12 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1)_0%,transparent_70%)]"
    >
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-4 py-1.5 glass rounded-full text-xs font-mono tracking-[0.2em] uppercase text-purple-400 mb-4"
        >
          The Future of Career Guidance
        </motion.div>
        <motion.h1 
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-8xl md:text-9xl font-serif font-bold text-white tracking-tighter leading-none"
        >
          Career <span className="italic font-normal text-zinc-500">Goal</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl font-serif italic text-zinc-500 max-w-xl mx-auto leading-relaxed border-t border-b border-white/5 py-8"
        >
          "The only way to do great work is to <span className="text-white font-bold">love what you do</span>."
          <br />
          <span className="text-zinc-700 text-[10px] font-sans not-italic mt-4 block tracking-[0.4em] uppercase">— Steve Jobs</span>
        </motion.p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05, letterSpacing: '0.1em' }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setSlide('main')}
        className="bg-white text-black px-16 py-5 rounded-full text-xl font-bold tracking-tight transition-all shadow-2xl shadow-white/10"
      >
        BEGIN JOURNEY
      </motion.button>
    </motion.div>
  );

  const renderOptionDetails = (option: CareerOption) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-10 rounded-[2rem] space-y-8 border-l-4 border-purple-500"
    >
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h3 className="text-4xl font-serif font-bold text-white">{option.label}</h3>
          {option.rating && (
            <div className="flex items-center gap-1 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(option.rating!) ? "currentColor" : "none"} />
              ))}
              <span className="ml-2 text-sm font-mono text-zinc-400">{option.rating}/5.0</span>
            </div>
          )}
        </div>
        <button onClick={() => setSelectedOption(null)} className="text-zinc-500 hover:text-white">✕</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-mono text-purple-400 uppercase tracking-widest flex items-center gap-2">
              <Info size={14} /> Definition
            </p>
            <p className="text-zinc-300 leading-relaxed italic">{option.definition || option.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-2xl space-y-1">
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                <DollarSign size={10} /> Potential Salary
              </p>
              <p className="text-white font-bold">{option.salary || 'N/A'}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl space-y-1">
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                <BarChart3 size={10} /> Market Scope
              </p>
              <p className="text-white font-bold">{option.scope || 'High'}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {option.domains && (
            <div className="space-y-3">
              <p className="text-xs font-mono text-purple-400 uppercase tracking-widest flex items-center gap-2">
                <Layers size={14} /> Key Domains
              </p>
              <div className="flex flex-wrap gap-2">
                {option.domains.map((domain, i) => (
                  <span key={i} className="px-4 py-2 bg-purple-500/10 text-purple-300 rounded-xl text-sm border border-purple-500/20">
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          )}

          {option.colleges && (
            <div className="space-y-3">
              <p className="text-xs font-mono text-blue-400 uppercase tracking-widest flex items-center gap-2">
                <GradIcon size={14} /> Top Institutions
              </p>
              <div className="flex flex-wrap gap-2">
                {option.colleges.map((college, i) => (
                  <span key={i} className="px-3 py-1.5 bg-blue-500/5 text-blue-300 rounded-lg text-xs border border-blue-500/10">
                    {college}
                  </span>
                ))}
              </div>
            </div>
          )}

          {option.currentAffairs && (
            <div className="space-y-3">
              <p className="text-xs font-mono text-green-400 uppercase tracking-widest flex items-center gap-2">
                <TrendingUp size={14} /> Current Affairs & Trends
              </p>
              <ul className="space-y-2">
                {option.currentAffairs.map((trend, i) => (
                  <li key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    {trend}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {option.subOptions && (
            <div className="space-y-3">
              <p className="text-xs font-mono text-purple-400 uppercase tracking-widest">Available Paths</p>
              <div className="space-y-2">
                {option.subOptions.map((sub, i) => (
                  <button 
                    key={i}
                    onClick={() => setSelectedOption(sub)}
                    className="w-full text-left p-4 bg-white/5 rounded-xl text-sm text-zinc-300 hover:bg-white/10 transition-all flex justify-between items-center group"
                  >
                    {sub.label}
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  const renderMainSelection = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 space-y-16 py-20"
    >
      <div className="text-center space-y-4">
        <h2 className="text-6xl md:text-7xl font-serif font-bold text-white leading-tight">
          Academic <span className="italic font-normal text-zinc-500">Excellence</span>
        </h2>
        <p className="text-zinc-500 font-mono text-sm tracking-[0.3em] uppercase">Select your trajectory</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {[
          { id: 'academics', label: 'Academics', icon: GraduationCap, color: 'purple', desc: 'Formal education trajectories' },
          { id: 'interests', label: 'Interests', icon: Heart, color: 'pink', desc: 'Passion-driven creative fields' },
          { id: 'timetable', label: 'Timetable', icon: Calendar, color: 'blue', desc: 'Strategic study architecture' },
          { id: 'roadmaps', label: 'Roadmaps', icon: Map, color: 'green', desc: 'Visual progression guides' },
          { id: 'mock-tests', label: 'Mock Tests', icon: ClipboardCheck, color: 'yellow', desc: 'Performance evaluation series' },
          { id: 'quiz-select', label: 'Aptitude', icon: BrainCircuit, color: 'orange', desc: 'Cognitive compatibility test' },
        ].map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ y: -10 }}
            onClick={() => setSlide(item.id as any)}
            className="glass p-10 rounded-[2.5rem] flex flex-col items-center text-center space-y-6 card-hover group"
          >
            <div className={`p-6 bg-${item.color}-500/10 rounded-3xl text-${item.color}-400 group-hover:scale-110 transition-transform duration-500`}>
              <item.icon size={48} strokeWidth={1.5} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-bold text-white">{item.label}</h3>
              <p className="text-zinc-500 italic text-sm leading-relaxed">{item.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl pt-12"
      >
        <motion.button
          animate={{ 
            boxShadow: [
              "0 0 20px rgba(168,85,247,0.1)", 
              "0 0 35px rgba(168,85,247,0.3)", 
              "0 0 20px rgba(168,85,247,0.1)"
            ] 
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          onClick={() => {
            setDiscoveryAnswers({});
            setCurrentDiscoveryIndex(0);
            setSlide('discovery-quiz');
          }}
          className="w-full glass p-8 rounded-[2rem] flex items-center justify-between group hover:border-purple-500/50 transition-all relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="p-4 bg-purple-500/20 rounded-2xl text-purple-400 group-hover:rotate-12 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(168,85,247,0.2)]">
              <HelpCircle size={32} />
            </div>
            <div className="text-left">
              <h4 className="text-2xl font-serif font-bold text-white">Confused about your path?</h4>
              <p className="text-zinc-500 italic">Take our 25-question strategic career assessment</p>
            </div>
          </div>
          <ArrowRight className="text-zinc-600 group-hover:text-purple-400 group-hover:translate-x-2 transition-all relative z-10" size={24} />
        </motion.button>
      </motion.div>
    </motion.div>
  );

  const renderAcademics = () => (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-5xl mx-auto py-20 px-6 space-y-12"
    >
      <div className="flex justify-between items-center border-b border-white/5 pb-8">
        <div className="space-y-1">
          <h2 className="text-5xl font-serif font-bold text-white">Academic Paths</h2>
          <p className="text-zinc-500 italic">Structured learning from foundation to mastery</p>
        </div>
        <button onClick={() => setSlide('main')} className="text-zinc-500 hover:text-white font-mono text-sm tracking-widest uppercase flex items-center gap-2">
          <ChevronLeft size={16} /> Return
        </button>
      </div>

      <div className="space-y-8">
        {selectedOption ? renderOptionDetails(selectedOption) : (
          <div className="space-y-6">
            {['10th', '12th', 'pg'].map((level) => (
              <div key={level} className="glass rounded-[2rem] overflow-hidden border border-white/5">
                <button 
                  onClick={() => toggleDropdown(level)}
                  className="w-full p-10 flex justify-between items-center hover:bg-white/5 transition-colors"
                >
                  <span className="text-3xl font-serif font-bold text-white">
                    {level === '10th' ? 'Secondary Education' : level === '12th' ? 'Higher Secondary' : 'Post-Graduate Studies'}
                  </span>
                  <ChevronDown className={`transition-transform duration-500 text-zinc-500 ${openDropdown === level ? 'rotate-180 text-purple-400' : ''}`} />
                </button>

                <AnimatePresence>
                  {openDropdown === level && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-10 pb-10 space-y-8"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.keys(ACADEMIC_DATA[level]).filter(k => k !== 'label' && k !== 'subOptions').map((s) => (
                          <button 
                            key={s}
                            onClick={() => setSelectedOption(ACADEMIC_DATA[level][s])}
                            className="text-left p-6 glass rounded-2xl hover:border-purple-500/50 transition-all group"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-xl font-bold text-white">{ACADEMIC_DATA[level][s].label}</span>
                              <ArrowRight size={18} className="text-zinc-600 group-hover:text-purple-400 transition-all" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {slide === 'landing' && renderLanding()}
        {slide === 'main' && renderMainSelection()}
        {slide === 'academics' && renderAcademics()}
        {slide === 'interests' && (
          <div className="max-w-5xl mx-auto py-20 px-6 space-y-12">
            <div className="flex justify-between items-center border-b border-white/5 pb-8">
              <h2 className="text-5xl font-serif font-bold text-white">Explore Interests</h2>
              <button onClick={() => setSlide('main')} className="text-zinc-500 hover:text-white font-mono text-sm tracking-widest uppercase flex items-center gap-2">
                <ChevronLeft size={16} /> Return
              </button>
            </div>
            {selectedOption ? renderOptionDetails(selectedOption) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {INTERESTS_DATA.map((interest, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedOption(interest)}
                    className="glass p-10 rounded-[2rem] text-left space-y-4 card-hover"
                  >
                    <h3 className="text-2xl font-serif font-bold text-white">{interest.label}</h3>
                    <p className="text-zinc-500 italic text-sm leading-relaxed">{interest.description}</p>
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        )}
        {slide === 'quiz-select' && (
          <div className="max-w-5xl mx-auto py-20 px-6 space-y-12 text-center">
            <h2 className="text-6xl font-serif font-bold text-white">Cognitive Mapping</h2>
            <p className="text-zinc-500 italic text-xl max-w-2xl mx-auto">Discover your inherent compatibility with various academic streams through our strategic assessment.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12">
              {['Science', 'Commerce', 'Arts'].map((s) => (
                <button
                  key={s}
                  onClick={() => { setQuizStream(s.toLowerCase()); setSlide('quiz-active'); }}
                  className="glass p-12 rounded-[2.5rem] text-3xl font-serif font-bold text-white card-hover"
                >
                  {s}
                </button>
              ))}
            </div>
            <button onClick={() => setSlide('main')} className="text-zinc-500 hover:text-white font-mono text-sm tracking-widest uppercase">Return to Main</button>
          </div>
        )}
        {slide === 'quiz-active' && quizStream && (
          <Quiz stream={quizStream} onBack={() => setSlide('quiz-select')} />
        )}
        {slide === 'discovery-quiz' && (
          <div className="max-w-4xl mx-auto py-20 px-6 space-y-12">
            <div className="flex justify-between items-center border-b border-white/5 pb-8">
              <div className="space-y-1">
                <h2 className="text-4xl font-serif font-bold text-white">Career Discovery</h2>
                <p className="text-zinc-500 italic">Question {currentDiscoveryIndex + 1} of 25</p>
              </div>
              <button onClick={() => setSlide('main')} className="text-zinc-500 hover:text-white font-mono text-sm tracking-widest uppercase">Exit</button>
            </div>

            <div className="glass p-12 rounded-[2.5rem] space-y-10">
              <h3 className="text-3xl font-serif font-bold text-white leading-tight">
                {CAREER_DISCOVERY_QUIZ[currentDiscoveryIndex].question}
              </h3>

              <div className="grid grid-cols-1 gap-4">
                {CAREER_DISCOVERY_QUIZ[currentDiscoveryIndex].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      const newAnswers = { ...discoveryAnswers, [CAREER_DISCOVERY_QUIZ[currentDiscoveryIndex].id]: option.category! };
                      setDiscoveryAnswers(newAnswers);
                      if (currentDiscoveryIndex < 24) {
                        setCurrentDiscoveryIndex(currentDiscoveryIndex + 1);
                      } else {
                        // Calculate result
                        const counts: Record<string, number> = {};
                        (Object.values(newAnswers) as string[]).forEach((cat: string) => {
                          counts[cat] = (counts[cat] || 0) + 1;
                        });
                        const sortedCategories = Object.entries(counts).sort((a, b) => b[1] - a[1]);
                        const topCategory = sortedCategories[0];
                        
                        const whyMap: Record<string, string> = {
                          'Science': 'Your analytical mind and curiosity about the natural world suggest a strong aptitude for scientific inquiry and research.',
                          'Medical': 'Your innate empathy combined with an interest in biological systems makes you an ideal candidate for healthcare and life sciences.',
                          'Commerce': 'Your strategic thinking and interest in economic systems point towards a successful career in business, finance, or management.',
                          'Arts': 'Your deep interest in human behavior, society, and communication suggests a path in humanities, law, or social sciences.',
                          'Tech': 'Your fascination with machines and software systems aligns perfectly with the rapidly evolving world of technology and engineering.',
                          'Creative': 'Your strong desire for self-expression and visual storytelling makes you a perfect fit for the creative and design industries.'
                        };

                        setDiscoveryResult({
                          category: topCategory[0],
                          score: (topCategory[1] / 25) * 100,
                          why: whyMap[topCategory[0]] || 'Your diverse interests suggest a versatile interdisciplinary path.'
                        });
                        setSlide('discovery-result');
                      }
                    }}
                    className="w-full text-left p-6 glass rounded-2xl hover:bg-white/10 transition-all text-lg font-medium group flex justify-between items-center"
                  >
                    {option.text}
                    <ArrowRight className="opacity-0 group-hover:opacity-100 transition-all" size={20} />
                  </button>
                ))}
              </div>

              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentDiscoveryIndex + 1) / 25) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}
        {slide === 'discovery-result' && discoveryResult && (
          <div className="max-w-5xl mx-auto py-20 px-6 space-y-12">
            <div className="text-center space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-block p-6 bg-purple-500/20 rounded-full text-purple-400 mb-4"
              >
                <Trophy size={64} />
              </motion.div>
              <h2 className="text-6xl font-serif font-bold text-white">Your Ideal Path</h2>
              <p className="text-zinc-500 italic text-xl">Based on your strategic assessment</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 glass p-12 rounded-[3rem] space-y-8">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-purple-400 uppercase tracking-widest">Recommended Domain</p>
                  <h3 className="text-5xl font-serif font-bold text-white">{discoveryResult.category}</h3>
                </div>
                
                <div className="space-y-4">
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    <Info size={14} /> Why this is better for you
                  </p>
                  <p className="text-xl text-zinc-300 leading-relaxed italic">
                    "{discoveryResult.why}"
                  </p>
                </div>

                <div className="pt-8 border-t border-white/5 flex gap-4">
                  <button 
                    onClick={() => setSlide('main')}
                    className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-all"
                  >
                    Explore {discoveryResult.category} Paths
                  </button>
                  <button 
                    onClick={() => setSlide('discovery-quiz')}
                    className="glass px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>

              <div className="glass p-10 rounded-[3rem] space-y-8">
                <h4 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <PieChart size={20} className="text-purple-400" /> Aptitude Dashboard
                </h4>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-mono">
                      <span className="text-zinc-400">Compatibility</span>
                      <span className="text-purple-400">{Math.round(discoveryResult.score)}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: `${discoveryResult.score}%` }} />
                    </div>
                  </div>

                  <div className="p-6 bg-white/5 rounded-2xl space-y-4">
                    <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Key Traits Identified</p>
                    <ul className="space-y-2">
                      {[
                        ...(discoveryResult.category === 'Science' ? ['Analytical Thinking', 'Problem Solving', 'Curiosity'] : []),
                        ...(discoveryResult.category === 'Medical' ? ['Empathy', 'Biological Interest', 'Resilience'] : []),
                        ...(discoveryResult.category === 'Commerce' ? ['Financial Literacy', 'Leadership', 'Strategic Planning'] : []),
                        ...(discoveryResult.category === 'Arts' ? ['Social Awareness', 'Communication', 'Critical Thinking'] : []),
                        ...(discoveryResult.category === 'Tech' ? ['Logical Reasoning', 'Technical Curiosity', 'Innovation'] : []),
                        ...(discoveryResult.category === 'Creative' ? ['Visual Thinking', 'Originality', 'Expression'] : []),
                      ].map((trait, i) => (
                        <li key={i} className="text-sm text-zinc-300 flex items-center gap-2">
                          <Sparkles size={12} className="text-purple-500" /> {trait}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {slide === 'mock-tests' && <MockTests onBack={() => setSlide('main')} />}
        {slide === 'timetable' && <SmartTimetable onBack={() => setSlide('main')} />}
        {slide === 'roadmaps' && <Roadmaps onBack={() => setSlide('main')} />}
      </AnimatePresence>

      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        <AcademicMentor />
        <ChatBot />
      </div>
    </div>
  );
}
