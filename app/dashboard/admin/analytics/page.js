'use client';
import { mockAnalyticsData } from '@/lib/mockData';
import { LineStatsChart, BarStatsChart, PieStatsChart } from '@/components/StatsChart';
import { Users, Briefcase, TrendingUp, Zap, Activity, Globe } from 'lucide-react';

const PIE_DATA = [
  { name: 'Engineering', value: 45 },
  { name: 'Design', value: 20 },
  { name: 'Data', value: 18 },
  { name: 'Management', value: 10 },
  { name: 'Security', value: 7 },
];

export default function AdminAnalyticsPage() {
  const { applicationsOverTime, skillDemand, platformStats } = mockAnalyticsData;

  const kpis = [
    { icon: Users, label: 'Total Users', value: platformStats.totalUsers.toLocaleString(), sub: '+48 this week', color: 'text-brand-400' },
    { icon: Briefcase, label: 'Active Jobs', value: platformStats.activeJobs, sub: 'Verified open roles', color: 'text-purple-400' },
    { icon: Activity, label: 'Total Applications', value: platformStats.totalApplications.toLocaleString(), sub: '+124 today', color: 'text-green-400' },
    { icon: TrendingUp, label: 'AI Success Rate', value: `${platformStats.successRate}%`, sub: 'Match accuracy', color: 'text-yellow-400' },
    { icon: Zap, label: 'AI Queries', value: platformStats.aiQueries.toLocaleString(), sub: 'Total processed', color: 'text-orange-400' },
    { icon: Globe, label: 'Avg Match Score', value: `${platformStats.avgMatchScore}%`, sub: 'Platform average', color: 'text-cyan-400' },
  ];

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-4xl font-black mb-2">Platform Analytics</h1>
        <p className="text-gray-500 text-lg">Real-time insights across the entire platform.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
              <Icon size={20} className={`${kpi.color} mb-3`} />
              <div className="text-3xl font-black mb-1">{kpi.value}</div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{kpi.label}</div>
              <div className="text-xs text-gray-600">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="font-bold mb-2">Applications Over Time</h3>
          <p className="text-xs text-gray-500 mb-6">Monthly application submissions</p>
          <LineStatsChart data={applicationsOverTime} xKey="month" yKey="count" label="Applications" color="#6366f1" />
        </div>
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="font-bold mb-2">Jobs by Category</h3>
          <p className="text-xs text-gray-500 mb-6">Distribution of active job listings</p>
          <PieStatsChart data={PIE_DATA} nameKey="name" valueKey="value" />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="font-bold mb-2">Top Skills in Demand</h3>
          <p className="text-xs text-gray-500 mb-6">Most requested skills across all job postings</p>
          <BarStatsChart data={skillDemand} xKey="skill" yKey="demand" label="Demand %" color="#a855f7" />
        </div>

        {/* System Health */}
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="font-bold mb-6">System Health</h3>
          <div className="space-y-5">
            {[
              { label: 'API Uptime', value: 99.9, color: 'bg-green-500' },
              { label: 'AI Response Time', value: 85, color: 'bg-brand-500' },
              { label: 'Database Load', value: 42, color: 'bg-yellow-500' },
              { label: 'Storage Used', value: 45, color: 'bg-purple-500' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="font-bold text-white">{item.value}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Events Table */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
        <h3 className="font-bold mb-6">Recent Platform Activity</h3>
        <div className="space-y-3">
          {[
            { event: 'New user registered', detail: 'Ayo Adeyemi (Student)', time: '2m ago', type: 'user' },
            { event: 'Job posted', detail: 'Frontend Dev at Flutterwave', time: '15m ago', type: 'job' },
            { event: 'CV analyzed', detail: 'Fatima Bello — Score: 88', time: '23m ago', type: 'ai' },
            { event: 'Application submitted', detail: 'Samuel → Paystack UI/UX', time: '45m ago', type: 'application' },
            { event: 'Mentor session booked', detail: 'Emeka → Dr. Adaeze', time: '1h ago', type: 'mentorship' },
          ].map((row, i) => (
            <div key={i} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${row.type === 'user' ? 'bg-brand-500' : row.type === 'job' ? 'bg-purple-500' : row.type === 'ai' ? 'bg-yellow-500' : row.type === 'application' ? 'bg-green-500' : 'bg-cyan-500'}`} />
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{row.event}</p>
                <p className="text-xs text-gray-500">{row.detail}</p>
              </div>
              <span className="text-xs text-gray-600 flex-shrink-0">{row.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
