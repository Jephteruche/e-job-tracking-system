'use client';
import { useState } from 'react';
import { BrainCircuit, Zap, BookOpen, Target, Users, Shield, RefreshCw, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const AI_MODULES = [
  { id: 'cv_analysis', name: 'CV Analysis Engine', desc: 'Parses and scores candidate CVs automatically', icon: BrainCircuit, enabled: true },
  { id: 'job_matching', name: 'Job Matching AI', desc: 'Matches candidates to jobs based on skills and experience', icon: Target, enabled: true },
  { id: 'skill_gap', name: 'Skill Gap Detector', desc: 'Identifies missing skills for target roles', icon: Zap, enabled: true },
  { id: 'course_rec', name: 'Course Recommender', desc: 'Suggests relevant upskilling courses', icon: BookOpen, enabled: true },
  { id: 'career_path', name: 'Career Path Predictor', desc: 'Generates multi-year career roadmaps', icon: Users, enabled: false },
  { id: 'interview_coach', name: 'Interview Coach', desc: 'AI-powered mock interview feedback', icon: Shield, enabled: true },
];

const USAGE_LOGS = [
  { action: 'CV Analyzed', user: 'Samuel Adebayo', time: '2 min ago', tokens: 420 },
  { action: 'Job Matched', user: 'Chioma Okoro', time: '8 min ago', tokens: 280 },
  { action: 'Skill Gap', user: 'Emeka Osei', time: '15 min ago', tokens: 350 },
  { action: 'Interview Coach', user: 'Fatima Bello', time: '32 min ago', tokens: 510 },
  { action: 'Career Path', user: 'Samuel Adebayo', time: '1h ago', tokens: 620 },
];

function Toggle({ value, onChange }) {
  return (
    <button onClick={onChange} className={`w-12 h-6 rounded-full p-1 transition-all ${value ? 'bg-brand-600' : 'bg-gray-700'}`}>
      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-0'}`} />
    </button>
  );
}

export default function AdminAIPage() {
  const [modules, setModules] = useState(AI_MODULES);
  const [globalAI, setGlobalAI] = useState(true);

  const toggleModule = (id) => {
    setModules(prev => prev.map(m => m.id === id ? { ...m, enabled: !m.enabled } : m));
    const mod = modules.find(m => m.id === id);
    toast.success(`${mod.name} ${mod.enabled ? 'disabled' : 'enabled'}`);
  };

  const toggleGlobal = () => {
    setGlobalAI(!globalAI);
    toast.success(`Global AI ${globalAI ? 'DISABLED' : 'ENABLED'}`);
    if (!globalAI) setModules(prev => prev.map(m => ({ ...m, enabled: true })));
  };

  const enabledCount = modules.filter(m => m.enabled).length;

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">AI Control Center</h1>
        <p className="text-gray-500 text-lg">Manage all AI modules and monitor usage across the platform.</p>
      </div>

      {/* Global Toggle */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-600/10 to-purple-600/10 border border-brand-500/20 flex items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-brand-600/20 flex items-center justify-center flex-shrink-0">
          <BrainCircuit size={32} className={globalAI ? 'text-brand-400' : 'text-gray-600'} />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-black mb-1">Global AI System</h3>
          <p className="text-gray-400 text-sm">Controls all AI features across the entire platform. Currently: <span className={globalAI ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>{globalAI ? 'ACTIVE' : 'DISABLED'}</span></p>
          <p className="text-xs text-gray-600 mt-1">{enabledCount}/{modules.length} modules active • 8,420 total AI queries</p>
        </div>
        <Toggle value={globalAI} onChange={toggleGlobal} />
      </div>

      {/* Module Cards */}
      <div>
        <h3 className="font-bold text-lg mb-4">AI Module Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map(mod => {
            const Icon = mod.icon;
            return (
              <div key={mod.id} className={`p-5 rounded-2xl border transition-all ${mod.enabled && globalAI ? 'bg-white/5 border-white/10 hover:border-brand-500/30' : 'bg-white/[0.02] border-white/5 opacity-60'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${mod.enabled && globalAI ? 'bg-brand-600/10' : 'bg-gray-800'}`}>
                      <Icon size={18} className={mod.enabled && globalAI ? 'text-brand-400' : 'text-gray-600'} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{mod.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{mod.desc}</p>
                    </div>
                  </div>
                  <Toggle value={mod.enabled && globalAI} onChange={() => globalAI && toggleModule(mod.id)} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Usage Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[{ label: 'Total Tokens', value: '8.4M' }, { label: 'Avg Response', value: '1.2s' }, { label: 'Success Rate', value: '98.7%' }].map((s, i) => (
          <div key={i} className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-3xl font-black mb-1">{s.value}</div>
            <div className="text-xs text-gray-500 font-semibold">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Logs */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold flex items-center gap-2"><Activity size={18} className="text-brand-400" /> Recent AI Usage</h3>
          <button onClick={() => toast.success('Logs refreshed')} className="p-2 text-gray-500 hover:text-white transition-colors"><RefreshCw size={16} /></button>
        </div>
        <div className="space-y-3">
          {USAGE_LOGS.map((log, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-500" />
                <div>
                  <span className="text-sm font-semibold">{log.action}</span>
                  <span className="text-gray-500 text-sm"> — {log.user}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{log.time}</p>
                <p className="text-xs text-brand-400 font-semibold">{log.tokens} tokens</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
