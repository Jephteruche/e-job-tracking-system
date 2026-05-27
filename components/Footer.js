import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black py-20 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 sm:gap-20">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-white">E-Job Tracker</span>
          </div>
          <p className="text-gray-400 max-w-xs leading-relaxed">
            Revolutionizing the job market with AI-powered matching and candidate growth.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-600 transition-colors text-white">
              <Twitter size={18} />
            </Link>
            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-600 transition-colors text-white">
              <Github size={18} />
            </Link>
            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-600 transition-colors text-white">
              <Linkedin size={18} />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Product</h4>
          <ul className="flex flex-col gap-4 text-gray-400">
            <li><Link href="#" className="hover:text-brand-400 transition-colors">AI Job Matching</Link></li>
            <li><Link href="#" className="hover:text-brand-400 transition-colors">Candidate Insights</Link></li>
            <li><Link href="#" className="hover:text-brand-400 transition-colors">Skill Recommendations</Link></li>
            <li><Link href="#" className="hover:text-brand-400 transition-colors">For Employers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="flex flex-col gap-4 text-gray-400">
            <li><Link href="#" className="hover:text-brand-400 transition-colors">About Us</Link></li>
            <li><Link href="#" className="hover:text-brand-400 transition-colors">Careers</Link></li>
            <li><Link href="#" className="hover:text-brand-400 transition-colors">Contact</Link></li>
            <li><Link href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact Us</h4>
          <div className="flex flex-col gap-4 text-gray-400">
            <p className="flex gap-2 items-center"><Mail size={18} /> support@ejobtracker.com</p>
            <p>Ilishan-Remo, Ogun State</p>
            <p>Babcock University</p>
          </div>
        </div>
      </div>
      
      <div className="mt-20 pt-10 border-t border-white/5 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} E-Job Tracking System. All rights reserved.
      </div>
    </footer>
  );
}
