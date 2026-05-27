'use client';
import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { Bell, Search, Settings, Sparkles } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import useAuthStore from '@/store/authStore';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, loading } = useAuthStore();

  // Infer role from URL (works even before auth loads)
  const urlRole = pathname.split('/')[2] || 'student';
  const role = profile?.role || urlRole;

  useEffect(() => {
    if (!loading && !profile) {
      router.replace('/login');
    }
  }, [loading, profile, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 text-sm">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Toaster position="top-right" reverseOrder={false} toastOptions={{ style: { background: '#111', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      <Sidebar role={role} />
      <main className="ml-64 p-8 min-h-screen">
        {/* Topbar */}
        <header className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
          <div className="flex items-center gap-4 bg-white/5 px-4 py-2.5 rounded-2xl border border-white/10 w-80 focus-within:border-brand-500/50 transition-colors">
            <Search size={16} className="text-gray-500 flex-shrink-0" />
            <input type="text" placeholder="Search anything..." className="bg-transparent border-none focus:outline-none text-sm w-full text-white placeholder-gray-500" />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 font-bold text-xs">
              <Sparkles size={14} /> AI: <span className="text-green-400">ACTIVE</span>
            </div>
            <button className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all relative">
              <Bell size={18} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-brand-500 rounded-full" />
            </button>
            <button className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all">
              <Settings size={18} />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-600 to-purple-600 border border-white/20 flex items-center justify-center font-black text-sm">
              {profile?.fullName?.[0] || '?'}
            </div>
          </div>
        </header>
        <div className="max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
