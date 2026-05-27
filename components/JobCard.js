import { Briefcase, MapPin, Clock, Sparkles } from 'lucide-react';

export default function JobCard({ job }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/50 transition-all group relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-600/20 flex items-center justify-center text-brand-400 font-black">
            {job.company[0]}
          </div>
          <div>
            <h3 className="font-bold text-lg group-hover:text-brand-400 transition-colors">{job.title}</h3>
            <p className="text-gray-500 text-sm">{job.company}</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-brand-400 font-bold bg-brand-500/10 px-3 py-1 rounded-full text-xs flex items-center gap-1">
            <Sparkles size={12} /> {job.matchScore}% Match
          </div>
          <span className="text-gray-600 text-xs mt-2 flex items-center gap-1">
            <Clock size={12} /> {job.posted}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-gray-400 mb-6">
        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
        <span className="flex items-center gap-1"><Briefcase size={14} /> {job.type}</span>
        <span className="font-bold text-gray-300">{job.salary}</span>
      </div>

      <button className="w-full py-3 bg-white/5 hover:bg-brand-600 rounded-xl font-bold transition-all border border-white/10 hover:border-brand-500 text-sm">
        Apply Now
      </button>
    </div>
  );
}
