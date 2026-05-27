import { NextResponse } from 'next/server';

// In production this would query Firestore. Using rich mock data for now.
const jobs = [
  { id: '1', title: 'Frontend Developer', company: 'Flutterwave', location: 'Lagos, Nigeria', salary: '₦600k - ₦900k', type: 'Full-time', skills: ['React', 'JavaScript', 'Tailwind CSS', 'Next.js'], matchScore: 92, posted: '2 days ago', description: 'Build beautiful, performant web interfaces for millions of users.', remote: false, category: 'Engineering', deadline: '2025-06-30', logo: 'F' },
  { id: '2', title: 'UI/UX Designer', company: 'Paystack', location: 'Remote', salary: '₦500k - ₦800k', type: 'Contract', skills: ['Figma', 'Prototyping', 'User Research', 'Adobe XD'], matchScore: 85, posted: '1 week ago', description: 'Design user-centric experiences across our payment products.', remote: true, category: 'Design', deadline: '2025-07-15', logo: 'P' },
  { id: '3', title: 'Junior React Engineer', company: 'Andela', location: 'Lagos / Remote', salary: '₦400k - ₦600k', type: 'Full-time', skills: ['React', 'JavaScript', 'CSS', 'Git'], matchScore: 78, posted: '3 days ago', description: 'Join a world-class distributed team building enterprise solutions.', remote: true, category: 'Engineering', deadline: '2025-06-20', logo: 'A' },
  { id: '4', title: 'Data Analyst', company: 'Access Bank', location: 'Lagos, Nigeria', salary: '₦550k - ₦750k', type: 'Full-time', skills: ['Python', 'SQL', 'Excel', 'Power BI', 'Tableau'], matchScore: 65, posted: '5 days ago', description: 'Turn financial data into actionable insights for the bank.', remote: false, category: 'Data', deadline: '2025-06-25', logo: 'A' },
  { id: '5', title: 'Backend Engineer (Node.js)', company: 'Cowrywise', location: 'Remote', salary: '₦700k - ₦1.1M', type: 'Full-time', skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'], matchScore: 70, posted: '1 day ago', description: 'Architect scalable APIs for our savings and investment platform.', remote: true, category: 'Engineering', deadline: '2025-07-01', logo: 'C' },
  { id: '6', title: 'Product Manager', company: 'Interswitch', location: 'Lagos, Nigeria', salary: '₦800k - ₦1.2M', type: 'Full-time', skills: ['Product Strategy', 'Agile', 'Roadmapping', 'Stakeholder Management'], matchScore: 55, posted: '4 days ago', description: 'Lead product vision and execution for our fintech ecosystem.', remote: false, category: 'Management', deadline: '2025-06-28', logo: 'I' },
  { id: '7', title: 'DevOps Engineer', company: 'TeamApt', location: 'Remote', salary: '₦650k - ₦950k', type: 'Full-time', skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux'], matchScore: 60, posted: '6 days ago', description: 'Build and maintain infrastructure that powers millions of transactions.', remote: true, category: 'Engineering', deadline: '2025-07-10', logo: 'T' },
  { id: '8', title: 'Cybersecurity Analyst', company: 'GTBank', location: 'Lagos, Nigeria', salary: '₦600k - ₦900k', type: 'Full-time', skills: ['Network Security', 'SIEM', 'Penetration Testing', 'Python'], matchScore: 48, posted: '2 weeks ago', description: 'Protect banking infrastructure from emerging threats.', remote: false, category: 'Security', deadline: '2025-06-15', logo: 'G' },
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search')?.toLowerCase();
  const type = searchParams.get('type');
  const category = searchParams.get('category');
  const remote = searchParams.get('remote');

  let filtered = [...jobs];
  if (search) filtered = filtered.filter(j => j.title.toLowerCase().includes(search) || j.company.toLowerCase().includes(search) || j.skills.some(s => s.toLowerCase().includes(search)));
  if (type && type !== 'all') filtered = filtered.filter(j => j.type === type);
  if (category && category !== 'all') filtered = filtered.filter(j => j.category === category);
  if (remote === 'true') filtered = filtered.filter(j => j.remote);

  return NextResponse.json({ success: true, jobs: filtered });
}

export async function POST(request) {
  const body = await request.json();
  const newJob = { id: String(Date.now()), ...body, posted: 'Just now', matchScore: 0 };
  jobs.push(newJob);
  return NextResponse.json({ success: true, job: newJob }, { status: 201 });
}
