'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Send, Loader2, CheckCircle, AlertCircle, RefreshCw, Mic } from 'lucide-react';
import toast from 'react-hot-toast';

const SAMPLE_QUESTIONS = {
  'Frontend Developer': [
    'Tell me about yourself and your experience with React.',
    'How do you ensure performance in large React applications?',
    'Describe a challenging project and how you solved the problems.',
    'What is the difference between useMemo and useCallback?',
    'How do you approach responsive design?',
  ],
  'General': [
    'Tell me about yourself.',
    'What is your greatest strength?',
    'Where do you see yourself in 5 years?',
    'Describe a time you worked under pressure.',
    'Why do you want to work here?',
  ],
};

function ScoreRing({ score }) {
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#f59e0b' : '#ef4444';
  const r = 36, circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg className="-rotate-90 absolute" width="96" height="96">
        <circle cx="48" cy="48" r={r} strokeWidth="6" stroke="rgba(255,255,255,0.05)" fill="none" />
        <circle cx="48" cy="48" r={r} strokeWidth="6" stroke={color} fill="none"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div className="text-center z-10">
        <div className="text-2xl font-black" style={{ color }}>{score}</div>
        <div className="text-[10px] text-gray-500 font-bold uppercase">Score</div>
      </div>
    </div>
  );
}

export default function InterviewCoach({ role = 'Frontend Developer' }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [scores, setScores] = useState([]);

  const questions = SAMPLE_QUESTIONS[role] || SAMPLE_QUESTIONS['General'];
  const question = questions[currentQ];

  const submitAnswer = async () => {
    if (!answer.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/interview-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, answer, role }),
      });
      const data = await res.json();
      if (data.success) {
        setEvaluation(data.evaluation);
        setScores(s => [...s, data.evaluation.score]);
      } else {
        toast.error('AI could not evaluate your answer');
      }
    } catch {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(q => q + 1);
      setAnswer('');
      setEvaluation(null);
    } else {
      setSessionComplete(true);
    }
  };

  const resetSession = () => {
    setCurrentQ(0);
    setAnswer('');
    setEvaluation(null);
    setSessionComplete(false);
    setScores([]);
  };

  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  if (sessionComplete) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-8 rounded-[2rem] bg-gradient-to-br from-brand-600/10 to-purple-600/10 border border-brand-500/20 text-center">
        <div className="text-5xl mb-6">🎉</div>
        <h3 className="text-2xl font-black mb-2">Session Complete!</h3>
        <p className="text-gray-400 mb-8">You answered {questions.length} questions.</p>
        <ScoreRing score={avgScore} />
        <p className="text-gray-400 text-sm mt-4 mb-8">Average Score: <span className="text-white font-bold">{avgScore}/100</span></p>
        <button onClick={resetSession} className="px-8 py-3 bg-brand-600 hover:bg-brand-500 rounded-2xl font-bold transition-all flex items-center gap-2 mx-auto">
          <RefreshCw size={18} /> Practice Again
        </button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-600 to-purple-600 rounded-full transition-all" style={{ width: `${((currentQ) / questions.length) * 100}%` }} />
        </div>
        <span className="text-xs font-bold text-gray-500">{currentQ + 1}/{questions.length}</span>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <BrainCircuit size={18} className="text-brand-400" />
            <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">Question {currentQ + 1}</span>
          </div>
          <p className="text-lg font-semibold text-white leading-relaxed">{question}</p>
        </motion.div>
      </AnimatePresence>

      {/* Answer Area */}
      {!evaluation && (
        <div className="space-y-3">
          <textarea
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            placeholder="Type your answer here... Be specific with examples."
            rows={5}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-brand-500 transition-colors resize-none placeholder-gray-600"
          />
          <button
            onClick={submitAnswer}
            disabled={!answer.trim() || loading}
            className="w-full py-4 bg-brand-600 hover:bg-brand-500 disabled:opacity-40 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            {loading ? <><Loader2 size={18} className="animate-spin" /> Analyzing...</> : <><Send size={18} /> Submit Answer</>}
          </button>
        </div>
      )}

      {/* Evaluation */}
      <AnimatePresence>
        {evaluation && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-start gap-6 mb-6">
                <ScoreRing score={evaluation.score} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl font-black">{evaluation.grade}</span>
                    <span className="text-gray-500 text-sm">Grade</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{evaluation.feedback}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h5 className="text-xs font-bold text-green-400 uppercase mb-2 flex items-center gap-1"><CheckCircle size={12} /> Strengths</h5>
                  <ul className="space-y-1">{evaluation.strengths?.map((s, i) => <li key={i} className="text-xs text-gray-400">• {s}</li>)}</ul>
                </div>
                <div>
                  <h5 className="text-xs font-bold text-yellow-400 uppercase mb-2 flex items-center gap-1"><AlertCircle size={12} /> Improve</h5>
                  <ul className="space-y-1">{evaluation.improvements?.map((s, i) => <li key={i} className="text-xs text-gray-400">• {s}</li>)}</ul>
                </div>
              </div>

              {evaluation.idealAnswer && (
                <div className="p-4 bg-brand-500/5 border border-brand-500/20 rounded-xl text-sm text-gray-400">
                  <span className="font-bold text-brand-400">Ideal approach: </span>{evaluation.idealAnswer}
                </div>
              )}
            </div>

            <button onClick={nextQuestion} className="w-full py-4 bg-gradient-to-r from-brand-600 to-purple-600 hover:opacity-90 rounded-2xl font-bold transition-all">
              {currentQ < questions.length - 1 ? 'Next Question →' : 'View Results 🎉'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
