'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Filter, Search } from 'lucide-react';
import CourseCard from '@/components/CourseCard';
import { mockCourses } from '@/lib/mockData';
import toast from 'react-hot-toast';

const SKILLS = ['All', 'React', 'Next.js', 'CSS', 'Python', 'AI', 'TypeScript', 'Docker'];

export default function CoursesPage() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [completed, setCompleted] = useState([]);

  const markComplete = (id) => {
    setCompleted(c => [...c, id]);
    toast.success('Course marked as complete! 🎉');
  };

  const filtered = mockCourses.filter(c =>
    (filter === 'All' || c.skill === filter) &&
    (!search || c.title.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">Upskilling Center</h1>
        <p className="text-gray-500 text-lg">AI-curated courses to close your skill gaps.</p>
      </div>

      {/* Progress Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-brand-600/10 to-purple-600/10 border border-brand-500/20 flex items-center gap-6">
        <div className="text-center">
          <div className="text-4xl font-black text-brand-400">{completed.length}</div>
          <div className="text-xs text-gray-500 font-bold uppercase mt-1">Completed</div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Overall Progress</span>
            <span className="font-bold text-white">{completed.length}/{mockCourses.length}</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-brand-600 to-purple-600 rounded-full transition-all"
              style={{ width: `${(completed.length / mockCourses.length) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex-1">
          <Search size={16} className="text-gray-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..."
            className="bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none flex-1" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {SKILLS.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${filter === s ? 'bg-brand-600 border-brand-500 text-white' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((course, i) => (
          <motion.div key={course.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <CourseCard course={course} onComplete={markComplete} isCompleted={completed.includes(course.id)} />
          </motion.div>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <BookOpen size={48} className="mx-auto mb-4 opacity-30" />
          <p className="font-bold">No courses found</p>
        </div>
      )}
    </div>
  );
}
