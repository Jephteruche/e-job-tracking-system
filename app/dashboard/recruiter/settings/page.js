'use client';
import { useState } from 'react';
import { Bell, Mail, Shield, Eye, Save, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '@/store/authStore';
import { updateUserProfile } from '@/lib/auth';

function Toggle({ value, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
      <div>
        <p className="font-semibold text-sm text-white">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      <button onClick={() => onChange(!value)} className={`w-12 h-6 rounded-full p-1 transition-all flex-shrink-0 ${value ? 'bg-brand-600' : 'bg-gray-700'}`}>
        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-0'}`} />
      </button>
    </div>
  );
}

export default function RecruiterSettingsPage() {
  const { profile, user, setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    company: profile?.company || '',
    emailNotifications: true,
    applicationAlerts: true,
    weeklyReport: false,
    aiMatching: true,
    profileVisible: true,
  });

  const toggle = (key) => setSettings(s => ({ ...s, [key]: !s[key] }));

  const save = async () => {
    setLoading(true);
    try {
      if (user) await updateUserProfile(user.uid, { company: settings.company });
      toast.success('Settings saved!');
    } catch { toast.error('Save failed'); }
    setLoading(false);
  };

  return (
    <div className="space-y-8 pb-20 max-w-2xl">
      <div>
        <h1 className="text-4xl font-black mb-2">Settings</h1>
        <p className="text-gray-500 text-lg">Manage your account and notification preferences.</p>
      </div>

      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
        <h3 className="font-bold flex items-center gap-2"><Shield size={18} className="text-brand-400" /> Company Profile</h3>
        <div>
          <label className="text-sm font-medium text-gray-300 mb-2 block">Company Name</label>
          <input value={settings.company} onChange={e => setSettings(s => ({ ...s, company: e.target.value }))}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-brand-500 text-sm" placeholder="Your company name" />
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Bell size={18} className="text-purple-400" /> Notifications</h3>
        <Toggle value={settings.emailNotifications} onChange={() => toggle('emailNotifications')} label="Email Notifications" description="Receive updates about new applicants via email" />
        <Toggle value={settings.applicationAlerts} onChange={() => toggle('applicationAlerts')} label="Application Alerts" description="Get notified when someone applies to your jobs" />
        <Toggle value={settings.weeklyReport} onChange={() => toggle('weeklyReport')} label="Weekly Report" description="Receive a weekly analytics digest every Monday" />
      </div>

      <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Eye size={18} className="text-green-400" /> Privacy & AI</h3>
        <Toggle value={settings.aiMatching} onChange={() => toggle('aiMatching')} label="AI Candidate Matching" description="Allow AI to automatically rank candidates for your jobs" />
        <Toggle value={settings.profileVisible} onChange={() => toggle('profileVisible')} label="Company Profile Visible" description="Allow candidates to see your company profile" />
      </div>

      <button onClick={save} disabled={loading} className="flex items-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-500 disabled:opacity-60 rounded-2xl font-bold transition-all">
        {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Save Settings
      </button>
    </div>
  );
}
