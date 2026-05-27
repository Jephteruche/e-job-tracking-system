'use client';
import Image from 'next/image';
import AuthForm from '@/components/AuthForm';
import { motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-black flex overflow-hidden">
      <Toaster position="top-right" />
      {/* Left: Image */}
      <div className="hidden lg:block lg:w-1/2 relative bg-brand-900">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900 to-purple-900 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div className="absolute bottom-12 left-12 max-w-md z-10">
          <div className="w-12 h-1 bg-brand-500 rounded mb-6" />
          <h1 className="text-5xl font-black text-white leading-tight mb-4">
            Level up your career with AI insights.
          </h1>
          <p className="text-gray-300 text-lg">
            Join thousands of students and recruiters already using E-Job Tracker to build the future.
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <AuthForm type="login" />
        </motion.div>
      </div>
    </div>
  );
}
