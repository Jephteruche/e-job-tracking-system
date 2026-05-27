import { Calendar, MapPin, Users, Clock, ExternalLink } from 'lucide-react';

const typeColors = {
  'Career Fair': 'bg-brand-500/10 border-brand-500/20 text-brand-400',
  'Webinar': 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  'Hackathon': 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
  'Workshop': 'bg-green-500/10 border-green-500/20 text-green-400',
};

export default function EventCard({ event, onRegister }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all group flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600/20 to-purple-600/20 flex items-center justify-center font-black text-white">
            {event.logo}
          </div>
          <div>
            <h3 className="font-bold text-white group-hover:text-brand-400 transition-colors leading-tight">
              {event.title}
            </h3>
            <p className="text-gray-500 text-sm">{event.organizer}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border flex-shrink-0 ${typeColors[event.type] || 'bg-white/5 border-white/10 text-gray-400'}`}>
          {event.type}
        </span>
      </div>

      <p className="text-gray-400 text-sm leading-relaxed">{event.description}</p>

      <div className="grid grid-cols-2 gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><Calendar size={12} /> {event.date}</span>
        <span className="flex items-center gap-1.5"><Clock size={12} /> {event.time}</span>
        <span className="flex items-center gap-1.5"><MapPin size={12} /> {event.location}</span>
        <span className="flex items-center gap-1.5"><Users size={12} /> {event.attendees} registered</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {event.tags.map(tag => (
          <span key={tag} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-semibold text-gray-400">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-3 mt-auto">
        <button
          onClick={() => onRegister?.(event)}
          className="flex-1 py-3 bg-brand-600 hover:bg-brand-500 rounded-xl font-bold text-sm transition-all text-white"
        >
          Register Now
        </button>
        <button className="p-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all">
          <ExternalLink size={16} />
        </button>
      </div>
    </div>
  );
}
