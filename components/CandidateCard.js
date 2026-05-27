import { User, MapPin, Star, Sparkles, ChevronRight } from 'lucide-react';

export default function CandidateCard({ candidate }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/50 transition-all group flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-5 w-full md:w-auto">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-white text-xl font-black">
          {candidate.name[0]}
        </div>
        <div>
          <h3 className="font-bold text-lg group-hover:text-brand-400 transition-colors">{candidate.name}</h3>
          <p className="text-gray-500 text-sm mb-2">{candidate.role}</p>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.slice(0, 3).map(skill => (
              <span key={skill} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-gray-400">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
        <div className="text-center">
          <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">AI Match</p>
          <div className="text-brand-400 font-black text-xl flex items-center gap-1">
            <Sparkles size={16} /> {candidate.matchScore}%
          </div>
        </div>
        
        <div className="text-center hidden sm:block">
          <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Status</p>
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
            candidate.status === 'Shortlisted' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
          }`}>
            {candidate.status}
          </span>
        </div>

        <button className="p-3 bg-white/5 hover:bg-brand-600 rounded-2xl text-gray-400 hover:text-white transition-all border border-white/10">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
