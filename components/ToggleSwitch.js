'use client';

export default function ToggleSwitch({ isOn, onToggle, label }) {
  return (
    <div className="flex justify-between items-center w-full">
      {label && <span className="text-gray-400 font-bold text-sm">{label}</span>}
      <button 
        onClick={onToggle}
        className={`w-14 h-8 rounded-full p-1 transition-all flex items-center ${isOn ? 'bg-brand-600' : 'bg-gray-700'}`}
      >
        <div className={`w-6 h-6 bg-white rounded-full transition-all transform ${isOn ? 'translate-x-6' : 'translate-x-0'} shadow-sm`} />
      </button>
    </div>
  );
}
