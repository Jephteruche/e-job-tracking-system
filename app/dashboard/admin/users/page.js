'use client';
import { useState } from 'react';
import { Search, MoreVertical, UserX, UserCheck, Mail, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_USERS = [
  { id: '1', name: 'Samuel Adebayo', email: 'samuel@babcock.edu.ng', role: 'student', status: 'active', joined: '2025-01-15', applications: 12 },
  { id: '2', name: 'Chioma Okoro', email: 'chioma@gmail.com', role: 'student', status: 'active', joined: '2025-02-01', applications: 7 },
  { id: '3', name: 'Dr. John Watson', email: 'jwatson@deloitte.com', role: 'recruiter', status: 'pending', joined: '2025-03-10', applications: 0 },
  { id: '4', name: 'Alice Peters', email: 'alice@flutterwave.com', role: 'recruiter', status: 'active', joined: '2025-01-28', applications: 0 },
  { id: '5', name: 'Emeka Osei', email: 'emeka@gmail.com', role: 'student', status: 'suspended', joined: '2025-04-05', applications: 3 },
  { id: '6', name: 'Fatima Bello', email: 'fatima@uni.edu.ng', role: 'student', status: 'active', joined: '2025-03-22', applications: 9 },
];

const STATUS_COLORS = {
  active: 'bg-green-500/10 text-green-400 border-green-500/20',
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  suspended: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState(MOCK_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState([]);

  const filtered = users.filter(u =>
    (roleFilter === 'all' || u.role === roleFilter) &&
    (statusFilter === 'all' || u.status === statusFilter) &&
    (!search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleStatus = (id) => {
    setUsers(prev => prev.map(u => {
      if (u.id !== id) return u;
      const next = u.status === 'active' ? 'suspended' : 'active';
      toast.success(`User ${next}`);
      return { ...u, status: next };
    }));
  };

  const toggleSelect = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-black mb-2">User Management</h1>
          <p className="text-gray-500 text-lg">Monitor and manage all platform users.</p>
        </div>
        {selected.length > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">{selected.length} selected</span>
            <button onClick={() => { selected.forEach(id => toggleStatus(id)); setSelected([]); }} className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm font-bold hover:bg-red-500/20 transition-all">
              Bulk Suspend
            </button>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Users', value: users.length },
          { label: 'Students', value: users.filter(u => u.role === 'student').length },
          { label: 'Recruiters', value: users.filter(u => u.role === 'recruiter').length },
        ].map((s, i) => (
          <div key={i} className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-3xl font-black mb-1">{s.value}</div>
            <div className="text-xs text-gray-500 font-semibold">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 focus-within:border-brand-500/50 transition-colors">
          <Search size={16} className="text-gray-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="bg-transparent text-white text-sm focus:outline-none flex-1 placeholder-gray-500" />
        </div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-500">
          <option value="all" className="bg-black">All Roles</option>
          <option value="student" className="bg-black">Students</option>
          <option value="recruiter" className="bg-black">Recruiters</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-500">
          <option value="all" className="bg-black">All Status</option>
          <option value="active" className="bg-black">Active</option>
          <option value="pending" className="bg-black">Pending</option>
          <option value="suspended" className="bg-black">Suspended</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 text-gray-500 text-[10px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4 text-left"><input type="checkbox" onChange={e => setSelected(e.target.checked ? filtered.map(u => u.id) : [])} className="rounded" /></th>
                <th className="px-6 py-4 text-left">User</th>
                <th className="px-6 py-4 text-left">Role</th>
                <th className="px-6 py-4 text-left">Joined</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map(user => (
                <tr key={user.id} className={`hover:bg-white/5 transition-colors ${selected.includes(user.id) ? 'bg-brand-500/5' : ''}`}>
                  <td className="px-6 py-5"><input type="checkbox" checked={selected.includes(user.id)} onChange={() => toggleSelect(user.id)} className="rounded" /></td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600/30 to-purple-600/30 flex items-center justify-center font-black text-brand-400 text-sm">{user.name[0]}</div>
                      <div>
                        <p className="font-semibold text-sm text-white">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5"><span className="text-xs font-bold text-gray-400 uppercase">{user.role}</span></td>
                  <td className="px-6 py-5 text-sm text-gray-500">{user.joined}</td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase border ${STATUS_COLORS[user.status]}`}>{user.status}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggleStatus(user.id)} className={`p-2 rounded-lg transition-all ${user.status === 'active' ? 'text-red-400 hover:bg-red-500/10' : 'text-green-400 hover:bg-green-500/10'}`}>
                        {user.status === 'active' ? <UserX size={15} /> : <UserCheck size={15} />}
                      </button>
                      <button onClick={() => toast.success(`Email sent to ${user.name}`)} className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                        <Mail size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-white/5 text-xs text-gray-500">
          Showing {filtered.length} of {users.length} users
        </div>
      </div>
    </div>
  );
}
