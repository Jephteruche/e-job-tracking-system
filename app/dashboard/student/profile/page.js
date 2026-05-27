'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Briefcase, Save, Plus, Loader2 } from 'lucide-react';
import SkillTag from '@/components/SkillTag';
import useAuthStore from '@/store/authStore';
import { updateUserProfile } from '@/lib/auth';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { profile, user, setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [form, setForm] = useState({
    fullName: profile?.fullName || '',
    bio: profile?.bio || '',
    location: profile?.location || '',
    experience: profile?.experience || '',
    company: profile?.company || '',
    skills: profile?.skills || [],
  });

  const handleSave = async () => {
    if (!user) { toast.error('Not logged in'); return; }
    setLoading(true);
    try {
      await updateUserProfile(user.uid, form);
      setAuth({ user, profile: { ...profile, ...form } });
      toast.success('Profile saved!');
    } catch { toast.error('Save failed'); }
    setLoading(false);
  };

  const addSkill = () => {
    if (!newSkill.trim() || form.skills.includes(newSkill.trim())) return;
    setForm(f => ({ ...f, skills: [...f.skills, newSkill.trim()] }));
    setNewSkill('');
  };

  const removeSkill = (skill) => setForm(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }));

  const Field = ({ label, icon: Icon, name, type = 'text', placeholder }) => (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2"><Icon size={14} />{label}</label>
      {type === 'textarea' ? (
        <textarea value={form[name]} onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))} placeholder={placeholder} rows={3}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors resize-none text-sm" />
      ) : (
        <input type={type} value={form[name]} onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))} placeholder={placeholder}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors text-sm" />
      )}
    </div>
  );

  return (
    <div className="space-y-8 pb-20 max-w-3xl">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-black mb-2">My Profile</h1>
          <p className="text-gray-500 text-lg">Keep your profile updated for better AI matches.</p>
        </div>
        <button onClick={handleSave} disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 disabled:opacity-60 rounded-2xl font-bold text-sm transition-all">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          Save Changes
        </button>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-3xl font-black text-white">
          {form.fullName?.[0] || '?'}
        </div>
        <div>
          <h2 className="text-2xl font-black">{form.fullName || 'Your Name'}</h2>
          <p className="text-gray-500">{profile?.email}</p>
          <span className="mt-2 inline-block px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-xs font-bold uppercase">{profile?.role}</span>
        </div>
      </div>

      {/* Fields */}
      <div className="space-y-5 p-6 rounded-3xl bg-white/5 border border-white/10">
        <h3 className="font-bold text-lg">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Full Name" icon={User} name="fullName" placeholder="Your name" />
          <Field label="Location" icon={MapPin} name="location" placeholder="Lagos, Nigeria" />
          <Field label="Experience Level" icon={Briefcase} name="experience" placeholder="e.g. 2 years, Entry Level" />
          {profile?.role === 'recruiter' && <Field label="Company" icon={Briefcase} name="company" placeholder="Company name" />}
        </div>
        <Field label="Bio" icon={User} name="bio" type="textarea" placeholder="Tell recruiters and peers about yourself..." />
      </div>

      {/* Skills */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
        <h3 className="font-bold text-lg">Skills</h3>
        <div className="flex flex-wrap gap-2 min-h-10">
          {form.skills.map(s => <SkillTag key={s} skill={s} color="brand" onRemove={removeSkill} />)}
        </div>
        <div className="flex gap-3">
          <input value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyDown={e => e.key === 'Enter' && addSkill()}
            placeholder="Add a skill..." className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500" />
          <button onClick={addSkill} className="px-4 py-2.5 bg-brand-600 hover:bg-brand-500 rounded-xl text-sm font-bold flex items-center gap-1.5 transition-all">
            <Plus size={16} /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
