'use client';
import { motion } from 'framer-motion';
import { BrainCircuit, BookOpen, Map, CheckCircle } from 'lucide-react';
import { mockCourses } from '@/lib/mockData';

export default function AIInsightsPanel({ isActive = true }) {
  if (!isActive) {
    return (
      <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center opacity-50 grayscale">
        <BrainCircuit size={48} className="text-gray-500 mb-4" />
        <h3 className="text-xl font-bold mb-2">AI Features Disabled</h3>
        <p className="text-gray-400">Ask your admin to enable AI insights for career growth tips.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="p-8 rounded-[2rem] bg-gradient-to-br from-brand-600/20 to-purple-600/20 border border-brand-500/20 backdrop-blur-xl relative overflow-hidden">
        <SparkleEffect />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <BrainCircuit className="text-brand-400" size={24} />
            <h3 className="text-xl font-black">AI Career Analysis</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Identified Skill Gaps</h4>
              <div className="flex flex-wrap gap-2">
                {['TypeScript', 'Unit Testing', 'Docker'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Project Quality</h4>
              <div className="flex items-center gap-2 text-green-400 font-bold">
                <CheckCircle size={18} /> High Impact Performance
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold flex items-center gap-2">
              <BookOpen size={18} className="text-blue-400" /> Suggested Courses
            </h4>
          </div>
          <ul className="space-y-3">
            {mockCourses.map((course, i) => (
              <li key={i} className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer border-b border-white/5 pb-2">
                {course.title} • <span className="text-brand-500">{course.platform}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
          <h4 className="font-bold flex items-center gap-2 mb-4">
            <Map size={18} className="text-purple-400" /> Career Roadmap
          </h4>
          <div className="space-y-4 border-l-2 border-brand-500/30 ml-2 pl-6">
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-brand-500 border-4 border-black" />
              <p className="text-xs font-bold text-brand-400 uppercase mb-1">Current</p>
              <p className="text-sm font-semibold">Junior Developer</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-black" />
              <p className="text-xs font-bold text-purple-400 uppercase mb-1">Target 2027</p>
              <p className="text-sm font-semibold">Senior Frontend Engineer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SparkleEffect() {
  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
      <div className="absolute top-10 left-10 w-20 h-20 bg-brand-500 rounded-full blur-[80px]" />
      <div className="absolute bottom-10 right-10 w-20 h-20 bg-purple-500 rounded-full blur-[80px]" />
    </div>
  );
}
