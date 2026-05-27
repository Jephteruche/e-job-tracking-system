'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Upload, Target, TrendingUp, BookOpen, Loader2, CheckCircle2, AlertTriangle, Map, Mic } from 'lucide-react';
import SkillTag from '@/components/SkillTag';
import InterviewCoach from '@/components/InterviewCoach';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

const TABS = ['CV Analysis', 'Skill Gap', 'Career Path', 'Interview Coach'];

function ProgressBar({ value }) {
  return (
    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 1 }}
        className="h-full bg-brand-600 rounded-full" />
    </div>
  );
}

export default function AIInsightsPage() {
  const [activeTab, setActiveTab] = useState('CV Analysis');
  const [cvAnalysis, setCvAnalysis] = useState(null);
  const [skillGap, setSkillGap] = useState(null);
  const [careerPath, setCareerPath] = useState(null);
  const [loading, setLoading] = useState(false);
  const [targetRole, setTargetRole] = useState('Senior Frontend Developer');
  const [cvText, setCvText] = useState('');

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': [], 'text/plain': [] },
    onDrop: () => {
      const text = `React Developer, 2 years experience. Skills: React, JavaScript, Tailwind CSS, Next.js, Git. BSc Computer Science, Babcock University 2024.`;
      setCvText(text);
      toast.success('CV loaded! Click Analyze to get AI insights.');
    },
  });

  const callAI = async (endpoint, body, setter) => {
    setLoading(true);
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json();
      if (data.success) { setter(data); toast.success('Done!'); }
      else toast.error(data.error || 'Failed');
    } catch { toast.error('Something went wrong'); }
    setLoading(false);
  };

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">AI Insights Engine</h1>
        <p className="text-gray-500 text-lg">Analyze your CV, find skill gaps, and build your career path.</p>
      </div>
      <div className="flex gap-2 bg-white/5 border border-white/10 rounded-2xl p-1.5 w-fit flex-wrap">
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab ? 'bg-brand-600 text-white' : 'text-gray-500 hover:text-white'}`}>
            {tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'CV Analysis' && (
          <motion.div key="cv" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
            <div {...getRootProps()} className={`p-10 rounded-3xl border-2 border-dashed cursor-pointer transition-all text-center ${isDragActive ? 'border-brand-500 bg-brand-500/5' : 'border-white/10 hover:border-brand-500/40'}`}>
              <input {...getInputProps()} />
              <Upload size={32} className="mx-auto text-gray-500 mb-4" />
              <p className="font-bold text-white mb-1">Upload your CV</p>
              <p className="text-sm text-gray-500">PDF or TXT</p>
              {cvText && <p className="text-xs text-green-400 mt-3 font-bold">✓ CV loaded</p>}
            </div>
            <button onClick={() => callAI('/api/ai/analyze-cv', { cvText }, (d) => setCvAnalysis(d.analysis))} disabled={loading || !cvText}
              className="px-8 py-4 bg-gradient-to-r from-brand-600 to-purple-600 disabled:opacity-40 rounded-2xl font-bold flex items-center gap-2">
              {loading ? <Loader2 size={20} className="animate-spin" /> : <BrainCircuit size={20} />}
              {loading ? 'Analyzing...' : 'Analyze CV with AI'}
            </button>
            {cvAnalysis && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-600/10 to-purple-600/10 border border-brand-500/20 flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-6xl font-black text-brand-400">{cvAnalysis.employabilityScore}</div>
                    <div className="text-xs text-gray-500 font-bold uppercase mt-1">Employability</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-black mb-2">{cvAnalysis.careerLevel}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{cvAnalysis.summary}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                    <h4 className="font-bold mb-4 flex items-center gap-2"><CheckCircle2 size={18} className="text-green-400" /> Skills Found</h4>
                    <div className="flex flex-wrap gap-2">{cvAnalysis.skills?.map(s => <SkillTag key={s} skill={s} color="green" />)}</div>
                  </div>
                  <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                    <h4 className="font-bold mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-yellow-400" /> Missing Skills</h4>
                    <div className="flex flex-wrap gap-2">{cvAnalysis.missingSkills?.map(s => <SkillTag key={s} skill={s} color="yellow" />)}</div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'Skill Gap' && (
          <motion.div key="gap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
            <div className="flex gap-4">
              <input value={targetRole} onChange={e => setTargetRole(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:outline-none focus:border-brand-500 text-sm"
                placeholder="Target role..." />
              <button onClick={() => callAI('/api/ai/skill-gap', { userSkills: cvAnalysis?.skills || ['React', 'JavaScript'], targetRole }, setSkillGap)}
                disabled={loading} className="px-6 py-3 bg-brand-600 disabled:opacity-40 rounded-2xl font-bold text-sm flex items-center gap-2">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Target size={16} />} Analyze
              </button>
            </div>
            {skillGap && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-600/10 to-purple-600/10 border border-brand-500/20">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-black">Readiness: {skillGap.overallReadiness}%</h3>
                    <span className="text-sm text-gray-500">{skillGap.estimatedTimeToReady} to ready</span>
                  </div>
                  <ProgressBar value={skillGap.overallReadiness} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[['Strong', skillGap.strongSkills, 'green'], ['Missing', skillGap.missingSkills, 'red'], ['Priority', skillGap.prioritySkills, 'yellow']].map(([label, skills, color]) => (
                    <div key={label} className={`p-5 rounded-2xl border bg-${color}-500/5 border-${color}-500/20`}>
                      <p className={`text-xs font-bold text-${color}-400 uppercase mb-3`}>{label}</p>
                      <div className="flex flex-wrap gap-2">{skills?.map(s => <SkillTag key={s} skill={s} color={color} size="sm" />)}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'Career Path' && (
          <motion.div key="path" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
            <button onClick={() => callAI('/api/ai/career-path', { currentRole: 'Junior Developer', skills: cvAnalysis?.skills || ['React'], experience: 'Entry Level', goals: targetRole }, setCareerPath)}
              disabled={loading} className="px-8 py-4 bg-gradient-to-r from-brand-600 to-purple-600 disabled:opacity-40 rounded-2xl font-bold flex items-center gap-2">
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Map size={20} />}
              {loading ? 'Generating...' : 'Generate My Roadmap'}
            </button>
            {careerPath && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative pl-8 space-y-8 border-l-2 border-brand-500/20">
                {careerPath.milestones?.map((m, i) => (
                  <div key={i} className="relative">
                    <div className={`absolute -left-[41px] w-5 h-5 rounded-full border-4 border-black ${m.status === 'current' ? 'bg-brand-500' : m.status === 'next' ? 'bg-purple-500' : 'bg-gray-700'}`} />
                    <div className={`p-5 rounded-2xl border ${m.status === 'current' ? 'bg-brand-500/5 border-brand-500/20' : 'bg-white/5 border-white/10'}`}>
                      <div className="flex justify-between mb-2">
                        <p className={`text-xs font-black uppercase ${m.status === 'current' ? 'text-brand-400' : 'text-gray-500'}`}>{m.year}</p>
                        <span className="text-xs text-gray-500">{m.salaryRange}</span>
                      </div>
                      <h4 className="font-bold mb-2">{m.role}</h4>
                      <div className="flex flex-wrap gap-2">{m.skillsNeeded?.map(s => <SkillTag key={s} skill={s} size="sm" />)}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'Interview Coach' && (
          <motion.div key="interview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-brand-600/10 to-purple-600/10 border border-brand-500/20 flex items-center gap-4">
              <Mic size={24} className="text-brand-400" />
              <div>
                <h3 className="font-bold">AI Interview Coach</h3>
                <p className="text-sm text-gray-400">Practice questions and get real-time AI feedback on your answers.</p>
              </div>
            </div>
            <InterviewCoach role="Frontend Developer" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
