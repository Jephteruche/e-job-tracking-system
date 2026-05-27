'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Star, MapPin, Briefcase, MessageCircle, Search, UserCheck } from 'lucide-react';
import { mockMentors, mockCandidates } from '@/lib/mockData';
import toast from 'react-hot-toast';

const TABS = ['Discover People', 'Find a Mentor'];

function PersonCard({ person, onConnect, connected }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-xl font-black text-white flex-shrink-0">
          {person.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-white">{person.name}</h3>
          <p className="text-sm text-gray-500 truncate">{person.role}</p>
          {person.university && <p className="text-xs text-gray-600 mt-0.5">{person.university}</p>}
          {person.company && <p className="text-xs text-brand-400 mt-0.5">{person.company}</p>}
        </div>
      </div>
      {person.skills && (
        <div className="flex flex-wrap gap-1.5">
          {person.skills.slice(0, 4).map(s => (
            <span key={s} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-semibold text-gray-400">{s}</span>
          ))}
        </div>
      )}
      {person.bio && <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{person.bio}</p>}
      <div className="flex gap-2 mt-auto">
        <button onClick={() => onConnect(person.name)}
          className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${connected ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-brand-600 hover:bg-brand-500 text-white'}`}>
          {connected ? <><UserCheck size={14} /> Connected</> : <><Users size={14} /> Connect</>}
        </button>
        <button className="p-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all">
          <MessageCircle size={16} />
        </button>
      </div>
    </div>
  );
}

function MentorCard({ mentor, onBook }) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-brand-600 flex items-center justify-center text-xl font-black text-white flex-shrink-0">
          {mentor.name[0]}
        </div>
        <div className="flex-1">
          <h3 className="font-bold">{mentor.name}</h3>
          <p className="text-sm text-gray-500">{mentor.role}</p>
          <p className="text-xs text-brand-400">{mentor.company}</p>
        </div>
        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1 ${mentor.available ? 'bg-green-400' : 'bg-gray-600'}`} />
      </div>
      <p className="text-xs text-gray-400 leading-relaxed">{mentor.bio}</p>
      <div className="flex flex-wrap gap-1.5">
        {mentor.skills.map(s => <span key={s} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-semibold text-gray-400">{s}</span>)}
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="flex items-center gap-1"><Star size={12} className="text-yellow-400" /> {mentor.rating} rating</span>
        <span>{mentor.sessions} sessions</span>
        <span>{mentor.experience} exp.</span>
      </div>
      <button onClick={() => onBook(mentor.name)} disabled={!mentor.available}
        className="w-full py-3 bg-brand-600 hover:bg-brand-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-2xl font-bold text-sm transition-all">
        {mentor.available ? 'Book a Session' : 'Currently Unavailable'}
      </button>
    </div>
  );
}

export default function NetworkingPage() {
  const [activeTab, setActiveTab] = useState('Discover People');
  const [search, setSearch] = useState('');
  const [connected, setConnected] = useState([]);

  const handleConnect = (name) => { setConnected(c => [...c, name]); toast.success(`Connected with ${name}!`); };
  const handleBook = (name) => toast.success(`Session request sent to ${name}!`);

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">Networking Hub</h1>
        <p className="text-gray-500 text-lg">Skill-based connections and mentor matching.</p>
      </div>
      <div className="flex gap-2 bg-white/5 border border-white/10 rounded-2xl p-1.5 w-fit">
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab ? 'bg-brand-600 text-white' : 'text-gray-500 hover:text-white'}`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 max-w-md focus-within:border-brand-500/50 transition-colors">
        <Search size={16} className="text-gray-500" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${activeTab.toLowerCase()}...`}
          className="bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none flex-1" />
      </div>
      {activeTab === 'Discover People' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCandidates.filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase())).map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <PersonCard person={p} onConnect={handleConnect} connected={connected.includes(p.name)} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockMentors.filter(m => !search || m.name.toLowerCase().includes(search.toLowerCase())).map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <MentorCard mentor={m} onBook={handleBook} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
