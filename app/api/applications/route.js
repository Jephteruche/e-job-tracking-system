import { NextResponse } from 'next/server';

// In-memory store (replace with Firestore in production)
let applications = [
  { id: '1', userId: 'mock', jobId: '1', jobTitle: 'Frontend Developer', company: 'Flutterwave', status: 'interview', appliedAt: '2025-05-10', notes: 'Technical interview scheduled', salary: '₦600k - ₦900k', logo: 'F' },
  { id: '2', userId: 'mock', jobId: '2', jobTitle: 'UI/UX Designer', company: 'Paystack', status: 'applied', appliedAt: '2025-05-12', notes: 'Waiting for response', salary: '₦500k - ₦800k', logo: 'P' },
  { id: '3', userId: 'mock', jobId: '4', jobTitle: 'Data Analyst', company: 'Access Bank', status: 'offer', appliedAt: '2025-05-01', notes: 'Offer received! ₦600k/month', salary: '₦550k - ₦750k', logo: 'A' },
  { id: '4', userId: 'mock', jobId: '6', jobTitle: 'Product Manager', company: 'Interswitch', status: 'rejected', appliedAt: '2025-04-28', notes: 'Overqualified', salary: '₦800k - ₦1.2M', logo: 'I' },
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId') || 'mock';
  const userApps = applications.filter(a => a.userId === userId || a.userId === 'mock');
  return NextResponse.json({ success: true, applications: userApps });
}

export async function POST(request) {
  const body = await request.json();
  const newApp = {
    id: String(Date.now()),
    status: 'applied',
    appliedAt: new Date().toISOString().split('T')[0],
    ...body,
  };
  applications.push(newApp);
  return NextResponse.json({ success: true, application: newApp }, { status: 201 });
}

export async function PATCH(request) {
  const body = await request.json();
  const { id, status, notes } = body;
  const idx = applications.findIndex(a => a.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  applications[idx] = { ...applications[idx], status, notes };
  return NextResponse.json({ success: true, application: applications[idx] });
}
