import { BookOpen, Clock, Star, ExternalLink, CheckCircle2 } from 'lucide-react';

const levelColors = {
  'Beginner': 'text-green-400 bg-green-500/10',
  'Intermediate': 'text-yellow-400 bg-yellow-500/10',
  'Advanced': 'text-red-400 bg-red-500/10',
};

export default function CourseCard({ course, onComplete, isCompleted }) {
  return (
    <div className={`p-6 rounded-3xl border transition-all group flex flex-col gap-4 ${isCompleted ? 'bg-green-500/5 border-green-500/20' : 'bg-white/5 border-white/10 hover:border-brand-500/30'}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-brand-600/10 flex items-center justify-center">
            <BookOpen size={20} className="text-brand-400" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-semibold">{course.platform}</span>
            <h3 className="font-bold text-white text-sm leading-tight group-hover:text-brand-400 transition-colors">
              {course.title}
            </h3>
          </div>
        </div>
        {isCompleted && <CheckCircle2 size={20} className="text-green-400 flex-shrink-0" />}
      </div>

      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
        <span className="flex items-center gap-1"><Star size={12} className="text-yellow-400" /> {course.rating}</span>
        <span className={`px-2 py-0.5 rounded-full font-bold ${levelColors[course.level]}`}>{course.level}</span>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <span className={`font-bold text-sm ${course.price === 'Free' || course.price?.includes('Free') ? 'text-green-400' : 'text-white'}`}>
          {course.price}
        </span>
        <div className="flex gap-2">
          {!isCompleted && onComplete && (
            <button
              onClick={() => onComplete(course.id)}
              className="px-3 py-2 bg-white/5 border border-white/10 hover:bg-green-500/10 hover:border-green-500/20 hover:text-green-400 rounded-xl text-xs font-bold text-gray-400 transition-all"
            >
              Mark Done
            </button>
          )}
          <a
            href={course.url}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 bg-brand-600 hover:bg-brand-500 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 transition-all"
          >
            Start <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </div>
  );
}
