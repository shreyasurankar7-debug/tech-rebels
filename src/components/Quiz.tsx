import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QUIZ_DATA } from '../data/quizData';
import { ChevronLeft, CheckCircle2 } from 'lucide-react';

interface QuizProps {
  stream: string;
  onBack: () => void;
}

export default function Quiz({ stream, onBack }: QuizProps) {
  const questions = QUIZ_DATA[stream] || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (score: number) => {
    const newScores = [...scores, score];
    if (currentIdx < questions.length - 1) {
      setScores(newScores);
      setCurrentIdx(currentIdx + 1);
    } else {
      setScores(newScores);
      setIsFinished(true);
    }
  };

  const calculateResult = () => {
    const total = scores.reduce((a, b) => a + b, 0);
    const percentage = (total / questions.length) * 100;
    return percentage.toFixed(1);
  };

  if (isFinished) {
    const result = parseFloat(calculateResult());
    let message = "";
    if (result > 80) message = "You are highly compatible with this stream! 🌟 Go for it!";
    else if (result > 50) message = "You have a good interest here. Worth exploring further! ✨";
    else message = "This might not be your primary strength, but passion can change everything! 🌈";

    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center space-y-8 text-center p-6"
      >
        <CheckCircle2 size={80} className="text-green-500" />
        <h2 className="text-4xl font-bold italic text-white">Quiz Completed! 🎉</h2>
        <div className="space-y-4">
          <p className="text-2xl italic text-zinc-300">Your Compatibility Score for <span className="text-purple-400 capitalize">{stream}</span>:</p>
          <div className="text-6xl font-black italic text-white">{result}%</div>
        </div>
        <p className="text-xl italic text-zinc-400 max-w-md">{message}</p>
        <button 
          onClick={onBack}
          className="bg-white text-black px-8 py-3 rounded-full font-bold italic hover:bg-zinc-200 transition-colors"
        >
          Back to Career Paths 🔙
        </button>
      </motion.div>
    );
  }

  const currentQuestion = questions[currentIdx];

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <button onClick={onBack} className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 italic">
        <ChevronLeft size={20} /> Back
      </button>

      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-zinc-500 italic text-sm">Question {currentIdx + 1} of {questions.length}</span>
          <span className="text-purple-400 italic font-bold capitalize">{stream} Quiz 📝</span>
        </div>
        <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
          <motion.div 
            className="bg-purple-500 h-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <motion.div 
        key={currentIdx}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-8"
      >
        <h3 className="text-3xl font-bold italic text-white leading-tight">
          {currentQuestion.question}
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((opt, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02, backgroundColor: '#27272a' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(opt.score)}
              className="w-full text-left p-5 rounded-2xl border border-zinc-700 bg-zinc-900 text-white italic text-lg transition-colors"
            >
              {opt.text}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
