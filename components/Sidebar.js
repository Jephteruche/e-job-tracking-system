'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Briefcase, UserCircle, Search, Settings,
  LogOut, BrainCircuit, Users, BookOpen, Calendar, Network,
  BarChart3, PlusCircle, ShieldCheck, Sparkles
} from 'lucide-react';
import useAuthStore from '@/store/authStore';

const navConfig = {
  student: [
    { name: 'Overview', href: '/dashboard/student', icon: LayoutDashboard },
    { name: 'Find Jobs', href: '/dashboard/student/jobs', icon: Search },
    { name: 'Applications', href: '/dashboard/student/applications', icon: Briefcase },
    { name: 'AI Insights', href: '/dashboard/student/ai', icon: BrainCircuit },
    { name: 'Courses', href: '/dashboard/student/courses', icon: BookOpen },
    { name: 'Networking', href: '/dashboard/student/networking', icon: Network },
    { name: 'Events', href: '/dashboard/student/events', icon: Calendar },
    { name: 'Profile', href: '/dashboard/student/profile', icon: UserCircle },
  ],
  recruiter: [
    { name: 'Overview', href: '/dashboard/recruiter', icon: LayoutDashboard },
    { name: 'Post a Job', href: '/dashboard/recruiter/post', icon: PlusCircle },
    { name: 'AI Talent Match', href: '/dashboard/recruiter/ai', icon: Sparkles },
    { name: 'Analytics', href: '/dashboard/recruiter/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/dashboard/recruiter/settings', icon: Settings },
  ],
  admin: [
    { name: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'User Management', href: '/dashboard/admin/users', icon: Users },
    { name: 'AI Control', href: '/dashboard/admin/ai', icon: BrainCircuit },
    { name: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
    { name: 'System Settings', href: '/dashboard/admin/settings', icon: ShieldCheck },
  ],
};

export default function Sidebar({ role = 'student' }) {
  const pathname = usePathname();
  const { profile, logout } = useAuthStore();
  const links = navConfig[role] || navConfig.student;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-black border-r border-white/10 p-6 flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-brand-600 p-2 rounded-lg text-white">
          <Briefcase size={20} />
        </div>
        <span className="font-black text-xl text-white tracking-tighter">E-JOB</span>
      </div>

      {/* Role Badge */}
      <div className="mb-6 px-2">
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
          role === 'admin' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
          role === 'recruiter' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
          'bg-brand-500/10 border-brand-500/20 text-brand-400'
        }`}>
          {role}
        </span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-brand-600/10 text-brand-400 border border-brand-500/20'
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={18} />
              <span className="font-semibold text-sm">{link.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info + Logout */}
      <div className="pt-6 border-t border-white/10 space-y-3">
        {profile && (
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-white font-black text-sm flex-shrink-0">
              {profile.fullName?.[0] || '?'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{profile.fullName}</p>
              <p className="text-xs text-gray-500 truncate">{profile.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full text-gray-500 hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all"
        >
          <LogOut size={18} />
          <span className="font-semibold text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}
