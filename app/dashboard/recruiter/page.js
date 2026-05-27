'use client';
import { motion } from 'framer-motion';
import { 
  Users, 
  Briefcase, 
  Sparkles, 
  Plus, 
  TrendingUp, 
  Search,
  Filter
} from 'lucide-react';
import { mockCandidates } from '@/lib/mockData';
import CandidateCard from '@/components/CandidateCard';
import toast from 'react-hot-toast';

export default function RecruiterDashboard() {
  const handlePostJob = () => {
    toast.success("Job Portal Opened!");
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black mb-2">Talent Overview</h1>
          <p className="text-gray-500 text-lg">Finding the best talent for your team.</p>
        </div>
        <button 
          onClick={handlePostJob}
          className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 shadow-xl shadow-brand-600/20"
        >
          <Plus size={20} />
          Post New Job
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<Briefcase size={24} />} title="Active Jobs" value="5" sub="2 closing this week" />
        <StatCard icon={<Users size={24} />} title="Total Candidates" value="482" sub="+12 today" />
        <StatCard icon={<TrendingUp size={24} />} title="Average Match" value="84%" sub="AI performance score" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black">Top AI Matches</h2>
              <div className="flex gap-3">
                <button className="p-2 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all">
                  <Filter size={18} />
                </button>
                <div className="relative group">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input 
                    type="text" 
                    placeholder="Search talent..." 
                    className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-brand-500 transition-all w-48"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {mockCandidates.map(candidate => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
              
              {/* Load more placeholder */}
              <button className="w-full py-4 border border-dashed border-white/10 rounded-3xl text-gray-500 font-bold hover:bg-white/5 transition-all mt-4">
                View All Candidates
              </button>
            </div>
          </section>
        </div>

        <div className="space-y-10">
          <section className="p-8 rounded-[2rem] bg-gradient-to-br from-brand-600/10 to-purple-600/10 border border-brand-500/20 relative overflow-hidden">
             <div className="flex items-center gap-3 mb-6">
              <Sparkles size={24} className="text-brand-400" />
              <h3 className="text-xl font-black">AI Recruitment Assistant</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              I've scanned **482 profiles** for your Frontend Developer role. 
              **Chioma Okoro** and **Adebayo Samuel** are your top matches.
            </p>
            <button className="w-full py-3 bg-brand-600 rounded-xl font-bold text-sm">
              Generate AI Summary
            </button>
          </section>

          <section className="p-8 rounded-[2rem] bg-white/5 border border-white/10">
            <h3 className="text-xl font-black mb-6">Recent Talent Logs</h3>
            <div className="space-y-4 text-xs text-gray-500">
               <p className="pb-4 border-b border-white/5">Samuel uploaded a new CV • 2m ago</p>
               <p className="pb-4 border-b border-white/5">Chioma applied for UI/UX • 1h ago</p>
               <p className="pb-4 border-b border-white/5">Recruiter marked Adebayo as "Shortlisted" • 3h ago</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, sub }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
      <div className="w-12 h-12 rounded-2xl bg-brand-600/10 flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-gray-500 font-semibold mb-1 uppercase tracking-widest text-xs">{title}</p>
        <h3 className="text-3xl font-black mb-2">{value}</h3>
        <p className="text-gray-600 text-sm">{sub}</p>
      </div>
    </div>
  );
}
