'use client';
import { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  BrainCircuit, 
  Activity, 
  Settings,
  MoreVertical
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [aiEnabled, setAiEnabled] = useState(true);

  const toggleAI = () => {
    setAiEnabled(!aiEnabled);
    toast.success(`AI System ${aiEnabled ? 'DISABLED' : 'ENABLED'} globally.`);
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black mb-2">Systems Control</h1>
          <p className="text-gray-500 text-lg">Manage platform health and global configurations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={<Users size={24} />} title="Total Users" value="1,280" sub="Students & Recruiters" />
        <StatCard icon={<ShieldCheck size={24} />} title="Active Jobs" value="45" sub="Verified open roles" />
        <StatCard icon={<BrainCircuit size={24} />} title="AI Queries" value="8.4k" sub="Total tokens used" />
        <StatCard icon={<Activity size={24} />} title="Uptime" value="99.9%" sub="Last 30 days" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-2xl font-black">User Management</h2>
              <button className="text-brand-400 font-bold text-sm">Download Report</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-gray-500 uppercase text-[10px] font-black tracking-widest">
                  <tr>
                    <th className="px-8 py-4">Name</th>
                    <th className="px-8 py-4">Role</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-white/5 font-medium">
                  {[
                    { name: 'Samuel Adebayo', role: 'Student', status: 'Active' },
                    { name: 'Chioma Okoro', role: 'Student', status: 'Active' },
                    { name: 'Dr. John Watson', role: 'Recruiter', status: 'Pending' },
                    { name: 'Alice Peters', role: 'Recruiter', status: 'Active' },
                  ].map((user, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="px-8 py-6">{user.name}</td>
                      <td className="px-8 py-6 text-gray-400 uppercase text-xs">{user.role}</td>
                      <td className="px-8 py-6">
                        <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-black ${
                          user.status === 'Active' ? 'text-green-400 bg-green-500/10' : 'text-yellow-400 bg-yellow-500/10'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <button className="text-gray-500 hover:text-white">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="space-y-10">
          <section className="p-8 rounded-[2rem] bg-white/5 border border-white/10 relative">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <BrainCircuit size={24} className={aiEnabled ? 'text-brand-400' : 'text-gray-600'} />
                <h3 className="text-xl font-black">Global AI</h3>
              </div>
              <button 
                onClick={toggleAI}
                className={`w-14 h-8 rounded-full p-1 transition-all ${aiEnabled ? 'bg-brand-600' : 'bg-gray-700'}`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transition-all transform ${aiEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Disabling this will turn off **CV Analysis, Job Matching, and Upskilling** across all user dashboards.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest bg-black/40 p-4 rounded-xl">
              <Settings size={14} /> Master Toggle Restricted
            </div>
          </section>

          <section className="p-8 rounded-[2rem] bg-white/5 border border-white/10">
             <h3 className="text-xl font-black mb-6">AI Usage Stats</h3>
             <div className="space-y-6">
               <StatItem title="Successful Matches" value="92%" />
               <StatItem title="Wait Time (Avg)" value="1.2s" />
               <StatItem title="Storage Usage" value="45/100 GB" />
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
      <div className="w-10 h-10 rounded-2xl bg-brand-600/10 flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-gray-500 font-semibold mb-1 uppercase tracking-widest text-[10px]">{title}</p>
        <h3 className="text-2xl font-black mb-1">{value}</h3>
        <p className="text-gray-600 text-[10px]">{sub}</p>
      </div>
    </div>
  );
}

function StatItem({ title, value }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
        <span>{title}</span>
        <span>{value}</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-brand-600" style={{ width: value.includes('%') ? value : '45%' }} />
      </div>
    </div>
  );
}
