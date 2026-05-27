'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, Clock, Building2 } from 'lucide-react';

const COLUMNS = [
  { id: 'applied', label: 'Applied', color: 'bg-blue-500', light: 'bg-blue-500/10 border-blue-500/20 text-blue-400' },
  { id: 'interview', label: 'Interview', color: 'bg-yellow-500', light: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' },
  { id: 'offer', label: 'Offer', color: 'bg-green-500', light: 'bg-green-500/10 border-green-500/20 text-green-400' },
  { id: 'rejected', label: 'Rejected', color: 'bg-red-500', light: 'bg-red-500/10 border-red-500/20 text-red-400' },
];

export default function KanbanBoard({ applications, onStatusChange }) {
  const [dragging, setDragging] = useState(null);

  const getColumnApps = (status) => applications.filter(a => a.status === status);

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    e.currentTarget.classList.add('ring-2', 'ring-brand-500/50');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('ring-2', 'ring-brand-500/50');
  };

  const handleDrop = (e, newStatus) => {
    e.preventDefault();
    e.currentTarget.classList.remove('ring-2', 'ring-brand-500/50');
    if (dragging && dragging.status !== newStatus) {
      onStatusChange(dragging.id, newStatus);
    }
    setDragging(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {COLUMNS.map((col) => (
        <div
          key={col.id}
          onDragOver={(e) => handleDragOver(e, col.id)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, col.id)}
          className="min-h-64 p-4 rounded-3xl bg-white/[0.03] border border-white/10 transition-all"
        >
          {/* Column Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${col.color}`} />
              <span className="font-bold text-sm text-gray-300">{col.label}</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-black border ${col.light}`}>
              {getColumnApps(col.id).length}
            </span>
          </div>

          {/* Cards */}
          <div className="space-y-3">
            {getColumnApps(col.id).map((app) => (
              <motion.div
                key={app.id}
                draggable
                onDragStart={() => setDragging(app)}
                onDragEnd={() => setDragging(null)}
                whileHover={{ scale: 1.02 }}
                className="p-4 bg-white/5 border border-white/10 rounded-2xl cursor-grab active:cursor-grabbing hover:border-brand-500/30 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600/30 to-purple-600/30 flex items-center justify-center font-black text-sm text-brand-400">
                    {app.logo || app.company?.[0]}
                  </div>
                  <GripVertical size={14} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
                </div>
                <h4 className="font-bold text-sm text-white mb-1 leading-tight">{app.jobTitle}</h4>
                <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
                  <Building2 size={11} /> {app.company}
                </div>
                {app.notes && (
                  <p className="text-xs text-gray-500 mb-3 leading-relaxed line-clamp-2 italic">
                    "{app.notes}"
                  </p>
                )}
                <div className="flex items-center gap-1 text-gray-600 text-[10px]">
                  <Clock size={10} /> Applied {app.appliedAt}
                </div>
              </motion.div>
            ))}

            {getColumnApps(col.id).length === 0 && (
              <div className="h-24 border border-dashed border-white/10 rounded-2xl flex items-center justify-center text-gray-600 text-xs">
                Drop here
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
