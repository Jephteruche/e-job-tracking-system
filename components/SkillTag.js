import { X } from 'lucide-react';

export default function SkillTag({ skill, onRemove, color = 'default', size = 'md' }) {
  const colorMap = {
    default: 'bg-white/5 border-white/10 text-gray-300 hover:border-brand-500/30',
    brand: 'bg-brand-500/10 border-brand-500/20 text-brand-400',
    green: 'bg-green-500/10 border-green-500/20 text-green-400',
    red: 'bg-red-500/10 border-red-500/20 text-red-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    purple: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  };

  const sizeMap = {
    sm: 'px-2.5 py-1 text-[10px]',
    md: 'px-3 py-1.5 text-xs',
    lg: 'px-4 py-2 text-sm',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-semibold transition-colors ${colorMap[color]} ${sizeMap[size]}`}>
      {skill}
      {onRemove && (
        <button
          onClick={() => onRemove(skill)}
          className="w-3.5 h-3.5 rounded-full bg-white/10 hover:bg-red-500/50 flex items-center justify-center transition-colors flex-shrink-0"
        >
          <X size={8} strokeWidth={3} />
        </button>
      )}
    </span>
  );
}
