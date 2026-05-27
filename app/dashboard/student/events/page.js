'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Filter } from 'lucide-react';
import EventCard from '@/components/EventCard';
import { mockEvents } from '@/lib/mockData';
import toast from 'react-hot-toast';

const TYPES = ['All', 'Career Fair', 'Webinar', 'Hackathon', 'Workshop'];

export default function EventsPage() {
  const [filter, setFilter] = useState('All');
  const [registered, setRegistered] = useState([]);

  const handleRegister = (event) => {
    if (registered.includes(event.id)) { toast.error('Already registered!'); return; }
    setRegistered(r => [...r, event.id]);
    toast.success(`Registered for "${event.title}"! Check your email.`);
  };

  const filtered = filter === 'All' ? mockEvents : mockEvents.filter(e => e.type === filter);

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">Events & Opportunities</h1>
        <p className="text-gray-500 text-lg">Career fairs, webinars, hackathons, and more.</p>
      </div>
      <div className="p-5 rounded-3xl bg-gradient-to-r from-brand-600/10 to-purple-600/10 border border-brand-500/20 flex items-center gap-5">
        <Calendar size={28} className="text-brand-400 flex-shrink-0" />
        <div>
          <p className="font-bold">Next Big Event: Babcock Career Fair 2025</p>
          <p className="text-sm text-gray-400">June 15, 2025 • 245 people registered</p>
        </div>
        <button className="ml-auto px-5 py-2.5 bg-brand-600 hover:bg-brand-500 rounded-xl font-bold text-sm transition-all flex-shrink-0" onClick={() => handleRegister(mockEvents[0])}>
          Register Now
        </button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {TYPES.map(t => (
          <button key={t} onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${filter === t ? 'bg-brand-600 border-brand-500 text-white' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((event, i) => (
          <motion.div key={event.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <EventCard event={event} onRegister={handleRegister} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
