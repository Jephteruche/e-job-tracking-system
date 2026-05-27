'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BriefcaseBusiness, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-dark py-4 px-6 md:px-12 flex justify-between items-center">
      <Link href="/" className="flex items-center gap-2">
        <div className="bg-brand-600 p-2 rounded-xl text-white">
          <BriefcaseBusiness size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight text-white hover:text-brand-400 transition-colors">
          E-Job Tracker
        </span>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-10">
        <Link href="#features" className="text-gray-300 hover:text-white transition-colors">Features</Link>
        <Link href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How it works</Link>
        <Link href="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
        <Link href="/register" className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-full font-semibold transition-all hover:scale-105">
          Get Started
        </Link>
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-black/90 backdrop-blur-xl p-8 flex flex-col gap-6 md:hidden border-t border-white/10"
        >
          <Link href="#features" className="text-xl text-gray-300" onClick={() => setIsOpen(false)}>Features</Link>
          <Link href="#how-it-works" className="text-xl text-gray-300" onClick={() => setIsOpen(false)}>How it works</Link>
          <Link href="/login" className="text-xl text-gray-300" onClick={() => setIsOpen(false)}>Login</Link>
          <Link href="/register" className="bg-brand-600 text-white p-4 rounded-xl text-center font-bold" onClick={() => setIsOpen(false)}>
            Get Started
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
