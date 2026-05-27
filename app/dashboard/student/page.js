'use client';
import { motion } from 'framer-motion';
import { FileUp, TrendingUp, Briefcase, Award } from 'lucide-react';
import { mockJobs } from '@/lib/mockData';
import JobCard from '@/components/JobCard';
import AIInsightsPanel from '@/components/AIInsightsPanel';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

export default function StudentDashboard() {
  const onDrop = (acceptedFiles) => {
    toast.success(`CV "${acceptedFiles[0].name}" uploaded! AI is analyzing...`);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black mb-2">Welcome back, Samuel!</h1>
          <p className="text-gray-500 text-lg">Here's what our AI found for you today.</p>
        </div>
        <div {...getRootProps()} className={`cursor-pointer px-6 py-3 rounded-2xl border-2 border-dashed transition-all flex items-center gap-3 font-bold ${isDragActive ? 'border-brand-500 bg-brand-500/10' : 'border-white/10 hover:border-brand-500/50 hover:bg-white/5'}`}>
          <input {...getInputProps()} />
          <FileUp size={20} className="text-brand-400" />
          Update CV
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<TrendingUp size={24} />} title="Applications" value="12" sub="4 active this week" />
        <StatCard icon={<Briefcase size={24} />} title="New Matches" value="8" sub="Based on your profile" />
        <StatCard icon={<Award size={24} />} title="Skills Identified" value="15" sub="3 new detected" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black flex items-center gap-2">
                Recommended for You
              </h2>
              <button className="text-brand-400 font-bold hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockJobs.slice(0, 2).map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-6">Latest Industry Trends</h2>
            <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 h-48 flex items-center justify-center text-gray-500 italic">
              AI Market Insights Loading...
            </div>
          </section>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-black mb-6">AI Growth Engine</h2>
            <AIInsightsPanel />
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
