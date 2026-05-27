'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Briefcase, Clock, Sparkles, SlidersHorizontal, X } from 'lucide-react';
import JobCard from '@/components/JobCard';
import SkillTag from '@/components/SkillTag';

const CATEGORIES = ['All', 'Engineering', 'Design', 'Data', 'Management', 'Security'];
const TYPES = ['All', 'Full-time', 'Contract', 'Internship'];

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, [search, category, type, remoteOnly]);

  const fetchJobs = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category !== 'All') params.set('category', category);
    if (type !== 'All') params.set('type', type);
    if (remoteOnly) params.set('remote', 'true');

    try {
      const res = await fetch(`/api/jobs?${params}`);
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch { setJobs([]); }
    setLoading(false);
  };

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">Find Jobs</h1>
        <p className="text-gray-500 text-lg">AI-matched opportunities tailored to your skills.</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 focus-within:border-brand-500/50 transition-colors">
          <Search size={18} className="text-gray-500 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search jobs, companies, skills..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-white placeholder-gray-500 focus:outline-none flex-1 text-sm"
          />
          {search && <button onClick={() => setSearch('')}><X size={16} className="text-gray-500 hover:text-white" /></button>}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl border font-bold text-sm transition-all ${showFilters ? 'bg-brand-600/10 border-brand-500/30 text-brand-400' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}
        >
          <SlidersHorizontal size={18} /> Filters
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-6">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Category</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${category === c ? 'bg-brand-600 border-brand-500 text-white' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Job Type</p>
            <div className="flex flex-wrap gap-2">
              {TYPES.map(t => (
                <button key={t} onClick={() => setType(t)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${type === t ? 'bg-brand-600 border-brand-500 text-white' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setRemoteOnly(!remoteOnly)}
              className={`w-12 h-6 rounded-full p-1 transition-all ${remoteOnly ? 'bg-brand-600' : 'bg-gray-700'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${remoteOnly ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className="text-sm font-semibold text-gray-300">Remote Only</span>
          </div>
        </motion.div>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-gray-500 text-sm">{loading ? 'Searching...' : `${jobs.length} jobs found`}</p>
        <div className="flex items-center gap-2 text-xs text-brand-400 font-bold">
          <Sparkles size={14} /> AI Match Scores Active
        </div>
      </div>

      {/* Job Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-52 rounded-3xl bg-white/5 border border-white/10 animate-pulse" />
          ))}
        </div>
      ) : jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job, i) => (
            <motion.div key={job.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <JobCard job={job} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 text-gray-500">
          <Search size={48} className="mx-auto mb-4 opacity-30" />
          <h3 className="text-xl font-bold mb-2">No jobs found</h3>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
