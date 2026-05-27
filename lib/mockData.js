/**
 * Rich Mock Data for E-Job Tracker
 * All data is designed to be swapped for real Firestore queries
 */

export const mockJobs = [
  { id: '1', title: 'Frontend Developer', company: 'Flutterwave', location: 'Lagos, Nigeria', salary: '₦600k - ₦900k', type: 'Full-time', skills: ['React', 'JavaScript', 'Tailwind CSS', 'Next.js'], matchScore: 92, posted: '2 days ago', remote: false, category: 'Engineering', logo: 'F' },
  { id: '2', title: 'UI/UX Designer', company: 'Paystack', location: 'Remote', salary: '₦500k - ₦800k', type: 'Contract', skills: ['Figma', 'Prototyping', 'User Research'], matchScore: 85, posted: '1 week ago', remote: true, category: 'Design', logo: 'P' },
  { id: '3', title: 'Junior React Engineer', company: 'Andela', location: 'Lagos / Remote', salary: '₦400k - ₦600k', type: 'Full-time', skills: ['React', 'JavaScript', 'CSS', 'Git'], matchScore: 78, posted: '3 days ago', remote: true, category: 'Engineering', logo: 'A' },
  { id: '4', title: 'Data Analyst', company: 'Access Bank', location: 'Lagos, Nigeria', salary: '₦550k - ₦750k', type: 'Full-time', skills: ['Python', 'SQL', 'Power BI'], matchScore: 65, posted: '5 days ago', remote: false, category: 'Data', logo: 'A' },
  { id: '5', title: 'Backend Engineer', company: 'Cowrywise', location: 'Remote', salary: '₦700k - ₦1.1M', type: 'Full-time', skills: ['Node.js', 'TypeScript', 'PostgreSQL'], matchScore: 70, posted: '1 day ago', remote: true, category: 'Engineering', logo: 'C' },
];

export const mockCandidates = [
  { id: '1', name: 'Adebayo Samuel', role: 'Frontend Developer', skills: ['React', 'Tailwind', 'JavaScript', 'TypeScript'], matchScore: 95, status: 'Shortlisted', experience: '2 years', location: 'Lagos', university: 'Babcock University' },
  { id: '2', name: 'Chioma Okoro', role: 'Product Designer', skills: ['Figma', 'UI/UX', 'Prototyping', 'Adobe XD'], matchScore: 88, status: 'Reviewed', experience: '3 years', location: 'Abuja', university: 'University of Lagos' },
  { id: '3', name: 'Emeka Osei', role: 'Full Stack Developer', skills: ['React', 'Node.js', 'MongoDB', 'Docker'], matchScore: 82, status: 'Applied', experience: '1 year', location: 'Port Harcourt', university: 'Rivers State University' },
  { id: '4', name: 'Fatima Bello', role: 'Data Scientist', skills: ['Python', 'TensorFlow', 'SQL', 'Power BI'], matchScore: 79, status: 'Applied', experience: '2 years', location: 'Lagos', university: 'Covenant University' },
];

export const mockCourses = [
  { id: '1', title: 'Mastering Next.js 15', platform: 'Udemy', skill: 'Next.js', url: '#', duration: '12 hours', level: 'Intermediate', rating: 4.8, price: 'Free' },
  { id: '2', title: 'Advanced CSS & Animations', platform: 'Coursera', skill: 'CSS', url: '#', duration: '8 hours', level: 'Intermediate', rating: 4.6, price: 'Free' },
  { id: '3', title: 'AI for Career Growth', platform: 'YouTube', skill: 'AI', url: '#', duration: '5 hours', level: 'Beginner', rating: 4.9, price: 'Free' },
  { id: '4', title: 'TypeScript Complete Guide', platform: 'Udemy', skill: 'TypeScript', url: '#', duration: '16 hours', level: 'Beginner', rating: 4.7, price: '₦15,000' },
  { id: '5', title: 'Docker & Kubernetes Bootcamp', platform: 'Udemy', skill: 'Docker', url: '#', duration: '20 hours', level: 'Advanced', rating: 4.8, price: '₦20,000' },
  { id: '6', title: 'Python for Data Science', platform: 'Coursera', skill: 'Python', url: '#', duration: '24 hours', level: 'Beginner', rating: 4.7, price: 'Free (Audit)' },
];

export const mockEvents = [
  { id: '1', title: 'Babcock University Career Fair 2025', type: 'Career Fair', date: '2025-06-15', time: '10:00 AM', location: 'BU Main Hall', mode: 'In-Person', attendees: 245, organizer: 'Babcock University Career Center', description: 'Connect with 50+ top Nigerian companies. Bring your CV and come ready to network.', tags: ['All Roles', 'Networking', 'Entry Level'], logo: 'BU' },
  { id: '2', title: 'Flutterwave Tech Webinar: Building Fintech Apps', type: 'Webinar', date: '2025-06-08', time: '2:00 PM', location: 'Online (Zoom)', mode: 'Virtual', attendees: 892, organizer: 'Flutterwave Engineering', description: 'Learn how Flutterwave engineers build scalable payment systems using React and Node.js.', tags: ['Engineering', 'Fintech', 'React'], logo: 'F' },
  { id: '3', title: 'Lagos Hackathon 2025: AI for Africa', type: 'Hackathon', date: '2025-07-01', time: '8:00 AM', location: 'Co-Creation Hub, Lagos', mode: 'In-Person', attendees: 320, organizer: 'CcHub Nigeria', description: '48-hour hackathon. Build AI solutions for African challenges. ₦2M prize pool.', tags: ['AI', 'Hackathon', 'All Levels'], logo: 'CC' },
  { id: '4', title: 'Google Developer Student Club: Cloud Workshop', type: 'Workshop', date: '2025-06-20', time: '1:00 PM', location: 'Online (Meet)', mode: 'Virtual', attendees: 156, organizer: 'GDSC Nigeria', description: 'Hands-on Google Cloud training. Learn to deploy applications on GCP.', tags: ['Cloud', 'DevOps', 'Students'], logo: 'G' },
];

export const mockMentors = [
  { id: '1', name: 'Dr. Adaeze Nwosu', role: 'Senior Software Engineer', company: 'Google', skills: ['React', 'System Design', 'Career Growth'], experience: '12 years', rating: 4.9, sessions: 145, available: true, bio: 'Helping the next generation of Nigerian engineers reach their full potential.' },
  { id: '2', name: 'Biodun Adesanya', role: 'Product Manager', company: 'Interswitch', skills: ['Product Strategy', 'Agile', 'Fintech'], experience: '8 years', rating: 4.8, sessions: 87, available: true, bio: 'I mentor early-career PMs on how to break into and thrive in product management.' },
  { id: '3', name: 'Zainab Musa', role: 'Data Science Lead', company: 'Access Bank', skills: ['Python', 'Machine Learning', 'SQL'], experience: '7 years', rating: 4.7, sessions: 62, available: false, bio: 'Passionate about democratizing data skills across Nigeria and Africa.' },
];

export const mockAnalyticsData = {
  applicationsOverTime: [
    { month: 'Jan', count: 2 }, { month: 'Feb', count: 4 }, { month: 'Mar', count: 3 },
    { month: 'Apr', count: 7 }, { month: 'May', count: 12 }, { month: 'Jun', count: 8 },
  ],
  skillDemand: [
    { skill: 'React', demand: 95 }, { skill: 'Python', demand: 88 }, { skill: 'Node.js', demand: 82 },
    { skill: 'TypeScript', demand: 78 }, { skill: 'Figma', demand: 72 }, { skill: 'SQL', demand: 68 },
  ],
  salaryTrends: [
    { role: 'Frontend Dev', avg: 750000 }, { role: 'Backend Dev', avg: 850000 },
    { role: 'Data Analyst', avg: 650000 }, { role: 'DevOps', avg: 900000 }, { role: 'UX Designer', demand: 700000 },
  ],
  platformStats: {
    totalUsers: 1280, activeJobs: 45, totalApplications: 3842,
    successRate: 68, aiQueries: 8420, avgMatchScore: 79,
  },
};
