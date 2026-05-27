'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Briefcase, TrendingUp, Award, Clock } from 'lucide-react';
import KanbanBoard from '@/components/KanbanBoard';
import toast from 'react-hot-toast';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('kanban'); // 'kanban' | 'list'

  useEffect(() => {
    fetch('/api/applications')
      .then(r => r.json())
      .then(d => { setApplications(d.applications || []); setLoading(false); });
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch('/api/applications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      setApplications(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
      toast.success(`Moved to ${newStatus}`);
    } catch { toast.error('Update failed'); }
  };

  const stats = {
    total: applications.length,
    active: applications.filter(a => ['applied', 'interview'].includes(a.status)).length,
    offers: applications.filter(a => a.status === 'offer').length,
    response: applications.length > 0
      ? Math.round((applications.filter(a => a.status !== 'applied').length / applications.length) * 100)
      : 0,
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-black mb-2">My Applications</h1>
          <p className="text-gray-500 text-lg">Track every application in your pipeline.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 gap-1">
            {['kanban', 'list'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-all ${view === v ? 'bg-brand-600 text-white' : 'text-gray-500 hover:text-white'}`}>
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Briefcase, label: 'Total Applied', value: stats.total, color: 'text-brand-400' },
          { icon: Clock, label: 'Active', value: stats.active, color: 'text-yellow-400' },
          { icon: Award, label: 'Offers', value: stats.offers, color: 'text-green-400' },
          { icon: TrendingUp, label: 'Response Rate', value: `${stats.response}%`, color: 'text-purple-400' },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="p-5 rounded-3xl bg-white/5 border border-white/10">
              <Icon size={20} className={`${s.color} mb-3`} />
              <div className="text-2xl font-black mb-1">{s.value}</div>
              <div className="text-xs text-gray-500 font-semibold">{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Board / List */}
      {loading ? (
        <div className="grid grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <div key={i} className="h-64 rounded-3xl bg-white/5 border border-white/10 animate-pulse" />)}
        </div>
      ) : view === 'kanban' ? (
        <KanbanBoard applications={applications} onStatusChange={handleStatusChange} />
      ) : (
        <div className="space-y-3">
          {applications.map(app => (
            <div key={app.id} className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between hover:border-brand-500/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-600/20 flex items-center justify-center font-black text-brand-400">
                  {app.logo || app.company?.[0]}
                </div>
                <div>
                  <h3 className="font-bold">{app.jobTitle}</h3>
                  <p className="text-sm text-gray-500">{app.company} • {app.appliedAt}</p>
                </div>
              </div>
              <select
                value={app.status}
                onChange={e => handleStatusChange(app.id, e.target.value)}
                className="bg-white/5 border border-white/10 text-sm rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-500"
              >
                {['applied', 'interview', 'offer', 'rejected'].map(s => <option key={s} value={s} className="bg-black capitalize">{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
