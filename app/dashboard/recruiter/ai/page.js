'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2, ChevronRight, UserCheck, X } from 'lucide-react';
import CandidateCard from '@/components/CandidateCard';
import { mockCandidates } from '@/lib/mockData';
import SkillTag from '@/components/SkillTag';
import toast from 'react-hot-toast';

export default function RecruiterAIPage() {
  const [jobTitle, setJobTitle] = useState('');
  const [ranking, setRanking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [shortlisted, setShortlisted] = useState([]);

  const rankCandidates = async () => {
    if (!jobTitle) { toast.error('Enter a job title'); return; }
    setLoading(true);
    // Simulate AI ranking by adding AI scores
    await new Promise(r => setTimeout(r, 1500));
    const ranked = mockCandidates.map(c => ({
      ...c,
      aiScore: Math.floor(Math.random() * 20) + 75,
      gaps: ['TypeScript', 'Unit Testing'].slice(0, Math.floor(Math.random() * 2) + 1),
    })).sort((a, b) => b.aiScore - a.aiScore);
    setRanking(ranked);
    toast.success(`AI ranked ${ranked.length} candidates for "${jobTitle}"`);
    setLoading(false);
  };

  const shortlist = (id) => {
    setShortlisted(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
    toast.success('Candidate status updated');
  };

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">AI Talent Match</h1>
        <p className="text-gray-500 text-lg">Let AI rank candidates for your open roles.</p>
      </div>

      {/* Input */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-brand-600/10 to-purple-600/10 border border-brand-500/20">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Sparkles size={18} className="text-brand-400" /> AI Candidate Ranker</h3>
        <div className="flex gap-4">
          <input value={jobTitle} onChange={e => setJobTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && rankCandidates()}
            placeholder="Enter role to match candidates for (e.g. Frontend Developer)"
            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-brand-500 text-sm transition-colors" />
          <button onClick={rankCandidates} disabled={loading || !jobTitle}
            className="px-6 py-3.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-40 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all flex-shrink-0">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading ? 'Ranking...' : 'Rank Candidates'}
          </button>
        </div>
      </div>

      {/* Shortlisted Counter */}
      {shortlisted.length > 0 && (
        <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl">
          <UserCheck size={20} className="text-green-400" />
          <span className="font-bold text-green-400">{shortlisted.length} candidate{shortlisted.length > 1 ? 's' : ''} shortlisted</span>
          <button onClick={() => toast.success('Shortlist exported!')} className="ml-auto text-xs font-bold text-green-400 hover:underline">
            Export Shortlist
          </button>
        </div>
      )}

      {/* Results */}
      {ranking && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg">{ranking.length} Candidates Ranked</h3>
            <span className="text-xs text-brand-400 font-bold flex items-center gap-1"><Sparkles size={12} /> Sorted by AI Score</span>
          </div>
          {ranking.map((candidate, i) => (
            <motion.div key={candidate.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-xl font-black text-white flex-shrink-0">
                  {candidate.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-bold">{candidate.name}</h3>
                      <p className="text-sm text-gray-500">{candidate.role}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl font-black text-brand-400">{candidate.aiScore}%</div>
                      <div className="text-xs text-gray-500">AI Match</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {candidate.skills.map(s => <SkillTag key={s} skill={s} size="sm" color="brand" />)}
                  </div>
                  {candidate.gaps?.length > 0 && (
                    <p className="text-xs text-gray-500">Skill gaps: <span className="text-yellow-400">{candidate.gaps.join(', ')}</span></p>
                  )}
                </div>
              </div>
              <div className="flex gap-3 mt-4 pt-4 border-t border-white/5">
                <button onClick={() => shortlist(candidate.id)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${shortlisted.includes(candidate.id) ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-brand-600/10 border border-brand-500/20 text-brand-400 hover:bg-brand-600 hover:text-white'}`}>
                  <UserCheck size={14} /> {shortlisted.includes(candidate.id) ? 'Shortlisted' : 'Shortlist'}
                </button>
                <button className="px-4 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all text-sm font-bold flex items-center gap-1.5">
                  View Profile <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
      {!ranking && !loading && (
        <div className="text-center py-20 text-gray-500">
          <Sparkles size={48} className="mx-auto mb-4 opacity-20" />
          <p className="font-bold">Enter a role above to start AI ranking</p>
        </div>
      )}
    </div>
  );
}
