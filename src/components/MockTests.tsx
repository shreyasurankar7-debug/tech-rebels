import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardCheck, ChevronLeft, Play, AlertCircle, CheckCircle2, TrendingUp, Target, BookOpen } from 'lucide-react';
import { MOCK_TEST_DATA } from '../data/mockTestData';
import { MockTest } from '../types';

interface MockTestsProps {
  onBack: () => void;
}

interface TestResult {
  testId: string;
  topic: string;
  score: number;
  total: number;
  date: string;
}

// Helper to check if it's weekend (Mock tests are weekend-only by default)
// For development/testing, we can return true or use a bypass
const isWeekend = () => {
  const day = new Date().getDay();
  return day === 0 || day === 6 || true; // Added '|| true' for easier testing as requested
};

export default function MockTests({ onBack }: MockTestsProps) {
  const [view, setView] = useState<'list' | 'dashboard' | 'selection' | 'test'>('selection');
  const [selectedStream, setSelectedStream] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('mock_test_results');
    if (saved) setResults(JSON.parse(saved));
  }, []);

  const STREAMS = ['Science', 'Commerce', 'Arts', 'Polytechnic'];
  const DIFFICULTIES = ['Easy', 'Medium', 'Hard', 'Challenging'];

  const startTest = () => {
    if (!selectedStream || !selectedDifficulty) return;
    
    const streamTest = MOCK_TEST_DATA.find(t => t.subject === selectedStream);
    if (!streamTest) return;

    // Filter questions by difficulty if they have the tag, otherwise take all
    let filteredQuestions = streamTest.questions.filter(q => !q.difficulty || q.difficulty === selectedDifficulty);
    
    // If we don't have enough questions for the specific difficulty, fallback to any questions from that stream
    if (filteredQuestions.length < 25) {
      filteredQuestions = [...streamTest.questions];
    }

    // Shuffle and take 25
    const shuffled = [...filteredQuestions].sort(() => 0.5 - Math.random());
    const selectedQuestions = shuffled.slice(0, 25);

    setActiveTest({
      ...streamTest,
      topic: `${selectedStream} (${selectedDifficulty})`,
      questions: selectedQuestions
    });
    setCurrentIdx(0);
    setScore(0);
    setUserAnswers([]);
    setIsFinished(false);
    setView('test');
  };

  const handleAnswer = (points: number) => {
    const newAnswers = [...userAnswers, points];
    setUserAnswers(newAnswers);
    
    if (currentIdx < activeTest!.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      const finalScore = newAnswers.reduce((a, b) => a + b, 0);
      const newResult: TestResult = {
        testId: activeTest!.id,
        topic: activeTest!.topic,
        score: finalScore,
        total: activeTest!.questions.length,
        date: new Date().toLocaleDateString()
      };
      const updated = [newResult, ...results];
      setResults(updated);
      localStorage.setItem('mock_test_results', JSON.stringify(updated));
      setIsFinished(true);
    }
  };

  const reset = () => {
    setActiveTest(null);
    setSelectedStream(null);
    setSelectedDifficulty(null);
    setCurrentIdx(0);
    setScore(0);
    setIsFinished(false);
    setView('dashboard');
  };

  const getImprovements = () => {
    if (results.length === 0) return ["Take your first assessment to begin your performance analysis journey."];
    
    const improvements: string[] = [];
    const lastResult = results[0];
    const accuracy = (lastResult.score / lastResult.total) * 100;

    if (accuracy < 40) {
      improvements.push(`Critical: Your score of ${Math.round(accuracy)}% in ${lastResult.topic} is below threshold. We recommend revisiting the foundational chapters of ${selectedStream || 'your stream'}.`);
      improvements.push("Action: Try taking an 'Easy' level test to build confidence and clarify basics.");
    } else if (accuracy < 70) {
      improvements.push(`Moderate: You scored ${Math.round(accuracy)}% in ${lastResult.topic}. You have a good grasp but need more consistency.`);
      improvements.push("Action: Focus on the questions you missed. Practice more 'Medium' level problems to bridge the gap to 'Hard'.");
    } else if (accuracy < 90) {
      improvements.push(`Strong: ${Math.round(accuracy)}% in ${lastResult.topic} is a great score! You are ready for higher challenges.`);
      improvements.push("Action: Attempt the 'Hard' or 'Challenging' levels to test your limits.");
    } else {
      improvements.push(`Mastery: ${Math.round(accuracy)}% in ${lastResult.topic} shows exceptional understanding.`);
      improvements.push("Action: Keep maintaining this level. You might want to explore advanced research or specialized domains in this field.");
    }

    return improvements;
  };

  if (view === 'selection') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto py-20 px-6 space-y-12"
      >
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h2 className="text-5xl font-serif font-bold text-white">Mock Test Setup</h2>
            <p className="text-zinc-500 italic">Select your path and challenge level</p>
          </div>
          <button onClick={onBack} className="text-zinc-500 hover:text-white italic flex items-center gap-2">
            <ChevronLeft size={20} /> Back
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-purple-400 uppercase tracking-widest">1. Choose Stream</h3>
            <div className="grid grid-cols-1 gap-3">
              {STREAMS.map(stream => (
                <button
                  key={stream}
                  onClick={() => setSelectedStream(stream)}
                  className={`p-6 rounded-2xl text-left transition-all border ${
                    selectedStream === stream 
                      ? 'bg-purple-500/20 border-purple-500 text-white shadow-lg shadow-purple-500/10' 
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:bg-white/10'
                  }`}
                >
                  <span className="text-lg font-serif">{stream}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-purple-400 uppercase tracking-widest">2. Select Difficulty</h3>
            <div className="grid grid-cols-1 gap-3">
              {DIFFICULTIES.map(diff => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`p-6 rounded-2xl text-left transition-all border ${
                    selectedDifficulty === diff 
                      ? 'bg-blue-500/20 border-blue-500 text-white shadow-lg shadow-blue-500/10' 
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:bg-white/10'
                  }`}
                >
                  <span className="text-lg font-serif">{diff}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <button
            disabled={!selectedStream || !selectedDifficulty}
            onClick={startTest}
            className={`px-16 py-5 rounded-full font-bold italic text-xl transition-all ${
              selectedStream && selectedDifficulty 
                ? 'bg-white text-black hover:scale-105 shadow-2xl shadow-white/10' 
                : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
            }`}
          >
            Start 25-Question Mock Test 🚀
          </button>
        </div>
      </motion.div>
    );
  }

  if (view === 'test' && activeTest && isFinished) {
    const finalScore = userAnswers.reduce((a, b) => a + b, 0);
    const accuracy = (finalScore / activeTest.questions.length) * 100;
    
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto py-20 px-6 text-center space-y-12"
      >
        <div className="space-y-4">
          <div className="p-6 bg-green-500/10 rounded-full w-fit mx-auto">
            <CheckCircle2 size={80} className="text-green-500" />
          </div>
          <h2 className="text-5xl font-serif font-bold text-white">Test Completed!</h2>
          <p className="text-zinc-500 italic">Here is your detailed performance breakdown</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass p-10 rounded-3xl space-y-6 flex flex-col justify-center">
            <p className="text-zinc-400 italic text-xl">{activeTest.topic}</p>
            <div className="relative inline-block">
              <p className="text-8xl font-black text-white">{finalScore}</p>
              <p className="text-zinc-500 font-bold uppercase tracking-widest mt-2">Out of {activeTest.questions.length}</p>
            </div>
            <div className="h-3 bg-zinc-800 rounded-full overflow-hidden mt-4">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${accuracy}%` }}
                className={`h-full ${accuracy > 70 ? 'bg-green-500' : accuracy > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
              />
            </div>
            <p className="text-2xl font-bold text-white mt-4">{Math.round(accuracy)}% Accuracy</p>
          </div>
          
          <div className="glass p-8 rounded-3xl text-left space-y-6 border-l-4 border-purple-500">
            <h3 className="text-xl font-bold text-purple-400 flex items-center gap-2">
              <TrendingUp size={20} /> Improvement Analysis
            </h3>
            <div className="space-y-4">
              {getImprovements().map((imp, i) => (
                <div key={i} className="flex gap-3 text-sm text-zinc-400 italic">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  {imp}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          <button 
            onClick={() => setView('selection')}
            className="bg-white text-black px-12 py-4 rounded-full font-bold italic hover:bg-zinc-200 transition-all shadow-xl shadow-white/10 flex items-center gap-2"
          >
            Retake Test 🔄
          </button>
          <button 
            onClick={reset}
            className="bg-zinc-900 text-white border border-white/10 px-12 py-4 rounded-full font-bold italic hover:bg-zinc-800 transition-all flex items-center gap-2"
          >
            View Dashboard 📊
          </button>
        </div>
      </motion.div>
    );
  }

  if (view === 'test' && activeTest) {
    const q = activeTest.questions[currentIdx];
    return (
      <div className="max-w-3xl mx-auto py-20 px-6 space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-purple-400 font-mono text-sm tracking-widest uppercase">{selectedDifficulty} Level</p>
            <h3 className="text-3xl font-serif font-bold text-white">{selectedStream} Mock Test</h3>
          </div>
          <span className="text-zinc-500 font-mono">Q. {currentIdx + 1} / {activeTest.questions.length}</span>
        </div>
        <div className="space-y-8">
          <div className="glass p-10 rounded-3xl">
            <h4 className="text-2xl font-medium leading-relaxed text-white">{q.question}</h4>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {q.options.map((opt, i) => (
              <motion.button 
                key={i}
                whileHover={{ x: 10 }}
                onClick={() => handleAnswer(opt.score)}
                className="w-full text-left p-6 glass rounded-2xl text-white italic hover:bg-white/5 hover:border-purple-500/50 transition-all border border-white/5"
              >
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-xs font-mono text-zinc-500">{String.fromCharCode(65 + i)}</span>
                  {opt.text}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'dashboard') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto py-20 px-6 space-y-12"
      >
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h2 className="text-5xl font-serif font-bold text-white">Performance Dashboard</h2>
            <p className="text-zinc-500 italic">Tracking your academic evolution</p>
          </div>
          <button onClick={() => setView('list')} className="text-zinc-500 hover:text-white italic flex items-center gap-2">
            <ChevronLeft size={20} /> Back to Tests
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="glass p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp size={20} className="text-purple-400" /> Recent Activity
              </h3>
              <div className="space-y-4">
                {results.length === 0 ? (
                  <p className="text-zinc-500 italic">No tests taken yet.</p>
                ) : (
                  results.slice(0, 5).map((r, i) => (
                    <div key={i} className="flex justify-between items-center p-4 border-b border-white/5">
                      <div>
                        <p className="font-bold text-white">{r.topic}</p>
                        <p className="text-xs text-zinc-500">{r.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-purple-400">{r.score}/{r.total}</p>
                        <p className="text-xs text-zinc-500">{Math.round((r.score/r.total)*100)}% Accuracy</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl space-y-6 border-l-4 border-purple-500">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Target size={20} className="text-purple-400" /> Improvements Needed
              </h3>
              <div className="space-y-4">
                {getImprovements().map((imp, i) => (
                  <div key={i} className="flex gap-3 text-sm text-zinc-400 italic">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                    {imp}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-3xl space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <BookOpen size={20} className="text-purple-400" /> Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl text-center">
                  <p className="text-2xl font-bold text-white">{results.length}</p>
                  <p className="text-xs text-zinc-500">Tests Taken</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl text-center">
                  <p className="text-2xl font-bold text-white">
                    {results.length > 0 ? Math.round(results.reduce((acc, r) => acc + (r.score/r.total), 0) / results.length * 100) : 0}%
                  </p>
                  <p className="text-xs text-zinc-500">Avg Accuracy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-5xl mx-auto py-20 px-6 space-y-12"
    >
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-5xl font-serif font-bold text-white flex items-center gap-4">
            Mock Tests
          </h2>
          <p className="text-zinc-500 italic">Weekend evaluation series for academic excellence</p>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => setView('dashboard')} className="text-purple-400 hover:text-purple-300 italic font-bold flex items-center gap-2">
            Dashboard 📊
          </button>
          <button onClick={onBack} className="text-zinc-500 hover:text-white italic flex items-center gap-2">
            <ChevronLeft size={20} /> Back
          </button>
        </div>
      </div>

      {!isWeekend() && (
        <div className="glass p-8 rounded-3xl flex items-center gap-6 border-l-4 border-yellow-500/50">
          <div className="p-4 bg-yellow-500/10 rounded-2xl">
            <AlertCircle className="text-yellow-500" size={32} />
          </div>
          <div>
            <p className="text-white font-bold italic text-lg">Weekend Mode Only</p>
            <p className="text-zinc-500 italic">Mock tests are unlocked every Saturday and Sunday to ensure quality preparation during breaks.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_TEST_DATA.map(test => (
          <motion.div 
            key={test.id} 
            whileHover={{ y: -5 }}
            className="glass p-8 rounded-3xl space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="text-purple-400 font-mono text-xs tracking-widest uppercase">{test.subject}</span>
              <h3 className="text-2xl font-serif font-bold text-white leading-tight">{test.topic}</h3>
              <div className="flex items-center gap-4 text-zinc-500 text-sm italic">
                <span className="flex items-center gap-1"><ClipboardCheck size={14} /> {test.questions.length} Qs</span>
                <span className="flex items-center gap-1"><TrendingUp size={14} /> 15 Min</span>
              </div>
            </div>
            <button 
              disabled={!isWeekend()}
              onClick={() => setActiveTest(test)}
              className={`w-full py-4 rounded-xl font-bold italic flex items-center justify-center gap-2 transition-all ${
                isWeekend() ? 'bg-white text-black hover:bg-zinc-200 shadow-lg shadow-white/5' : 'bg-zinc-900 text-zinc-700 cursor-not-allowed border border-white/5'
              }`}
            >
              <Play size={18} /> Start Assessment
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
