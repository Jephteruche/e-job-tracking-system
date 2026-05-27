'use client';
import { mockAnalyticsData } from '@/lib/mockData';
import { LineStatsChart, BarStatsChart } from '@/components/StatsChart';
import { TrendingUp, Users, Briefcase, Star } from 'lucide-react';

export default function RecruiterAnalyticsPage() {
  const { applicationsOverTime, skillDemand, platformStats } = mockAnalyticsData;

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">Recruitment Analytics</h1>
        <p className="text-gray-500 text-lg">Data-driven insights for smarter hiring.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Briefcase, label: 'Active Jobs', value: '5', sub: '2 closing this week', color: 'text-brand-400' },
          { icon: Users, label: 'Total Applicants', value: '482', sub: '+12 today', color: 'text-purple-400' },
          { icon: TrendingUp, label: 'Avg Match Score', value: '84%', sub: 'AI performance', color: 'text-green-400' },
          { icon: Star, label: 'Hire Rate', value: '23%', sub: 'Industry avg: 18%', color: 'text-yellow-400' },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
              <Icon size={20} className={`${s.color} mb-3`} />
              <div className="text-3xl font-black mb-1">{s.value}</div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{s.label}</div>
              <div className="text-xs text-gray-600">{s.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="font-bold mb-6">Applications Over Time</h3>
          <LineStatsChart data={applicationsOverTime} xKey="month" yKey="count" label="Applications" color="#6366f1" />
        </div>
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="font-bold mb-6">Top Skills in Demand</h3>
          <BarStatsChart data={skillDemand} xKey="skill" yKey="demand" label="Demand %" color="#a855f7" />
        </div>
      </div>

      {/* Funnel */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
        <h3 className="font-bold mb-6">Hiring Funnel</h3>
        <div className="space-y-4">
          {[
            { stage: 'Applications Received', count: 482, pct: 100, color: 'bg-brand-600' },
            { stage: 'CV Screened by AI', count: 312, pct: 65, color: 'bg-purple-600' },
            { stage: 'Shortlisted', count: 89, pct: 18, color: 'bg-yellow-500' },
            { stage: 'Interviewed', count: 34, pct: 7, color: 'bg-orange-500' },
            { stage: 'Hired', count: 11, pct: 2, color: 'bg-green-500' },
          ].map((row, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300 font-medium">{row.stage}</span>
                <span className="font-bold text-white">{row.count} <span className="text-gray-500 font-normal">({row.pct}%)</span></span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className={`h-full ${row.color} rounded-full transition-all`} style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
