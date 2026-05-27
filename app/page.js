'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowRight, 
  BrainCircuit, 
  Target, 
  Users, 
  Zap,
  CheckCircle2,
  Rocket
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LandingPage() {
  const features = [
    {
      title: "AI Job Matching",
      desc: "Instant matching based on your unique skill set and career goals.",
      icon: <Target className="text-brand-400" size={32} />,
      color: "bg-blue-500/10"
    },
    {
      title: "CV Analysis",
      desc: "Get deep insights into your CV and actionable improvement tips.",
      icon: <BrainCircuit className="text-purple-400" size={32} />,
      color: "bg-purple-500/10"
    },
    {
      title: "Upskilling Paths",
      desc: "Personalized course recommendations to bridge your skill gaps.",
      icon: <Zap className="text-yellow-400" size={32} />,
      color: "bg-yellow-500/10"
    },
    {
      title: "Smart Networking",
      desc: "Connect with industry leaders and peers in your specific field.",
      icon: <Users className="text-green-400" size={32} />,
      color: "bg-green-500/10"
    }
  ];

  return (
    <div className="bg-black text-white selection:bg-brand-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden min-h-screen flex items-center">
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-30 md:opacity-100 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-black via-black/40 to-black z-10" />
          <Image 
            src="/images/hero-image.png" 
            alt="AI Career Ecosystem" 
            layout="fill"
            objectFit="cover"
            priority
            className="opacity-70"
          />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-sm font-semibold mb-8">
                <Rocket size={16} />
                <span>Next-Gen Career Intelligence</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
                Smarter Hiring. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">
                  Smarter Careers.
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed mb-12">
                Connect with top opportunities in Nigeria. Let our AI-driven ecosystem 
                analyze your path, suggest upskilling, and find your perfect role.
              </p>
              <div className="flex flex-wrap gap-5">
                <Link href="/register" className="px-8 py-4 bg-brand-600 hover:bg-brand-500 rounded-full font-bold transition-all shadow-xl shadow-brand-600/20 flex items-center gap-2 group">
                  Get Started Free <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/login" className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-bold transition-all">
                  Login to Profile
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Built for Success</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            We’ve integrated artificial intelligence at every step of your professional journey or recruitment process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/50 transition-colors group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 bg-brand-950/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Hired in 3 Steps</h2>
            <p className="text-gray-400">Our streamlined process gets you where you need to be, fast.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start relative">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-8 text-2xl font-black shadow-lg shadow-brand-600/30">1</div>
              <h3 className="text-2xl font-bold mb-4">Complete Profile</h3>
              <p className="text-gray-400">Tell us about your background, skills, and ambitions.</p>
            </div>
            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-8 text-2xl font-black shadow-lg shadow-brand-600/30">2</div>
              <h3 className="text-2xl font-bold mb-4">Upload CV</h3>
              <p className="text-gray-400">Let our AI analyze your data and match your profile.</p>
            </div>
            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-8 text-2xl font-black shadow-lg shadow-brand-600/30">3</div>
              <h3 className="text-2xl font-bold mb-4">Get Matched</h3>
              <p className="text-gray-400">View role suggestions and connect with top recruiters.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Section: Roles */}
      <section className="py-32 grid grid-cols-1 md:grid-cols-2">
        <div className="p-12 md:p-24 bg-brand-900/10 flex flex-col justify-center gap-8 border-b md:border-b-0 md:border-r border-white/5">
          <h2 className="text-4xl font-black">For Future Talents</h2>
          <ul className="flex flex-col gap-5">
            {[
              "Exposure to top Nigerian companies",
              "AI-driven skill gap identification",
              "Career path mapping & course guides",
              "1-click application system"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-300">
                <CheckCircle2 className="text-brand-400" size={20} /> {item}
              </li>
            ))}
          </ul>
          <Link href="/register?role=student" className="w-fit px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-bold transition-all">
            Join as Student
          </Link>
        </div>
        <div className="p-12 md:p-24 bg-purple-900/10 flex flex-col justify-center gap-8">
          <h2 className="text-4xl font-black">For Top Recruiters</h2>
           <ul className="flex flex-col gap-5">
            {[
              "AI candidate ranking (by skill match)",
              "Automated CV summaries & parsing",
              "Advanced recruitment analytics",
              "Access to Babcock University's best"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-300">
                <CheckCircle2 className="text-brand-400" size={20} /> {item}
              </li>
            ))}
          </ul>
          <Link href="/register?role=recruiter" className="w-fit px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-bold transition-all">
            Post Opportunities
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 md:px-12 text-center">
        <div className="max-w-4xl mx-auto p-12 md:p-24 rounded-[3rem] bg-gradient-to-br from-brand-600 to-purple-600 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">Start Your Professional Journey Today</h2>
          <div className="flex flex-wrap justify-center gap-5 relative z-10">
            <Link href="/register" className="px-10 py-5 bg-white text-black rounded-full font-black text-xl hover:scale-105 active:scale-95 transition-all">
              Sign Up Now
            </Link>
            <Link href="/login" className="px-10 py-5 bg-black/20 hover:bg-black/30 backdrop-blur-md rounded-full font-bold text-xl transition-all">
              Login
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
