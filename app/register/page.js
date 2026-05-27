'use client';
import AuthForm from '@/components/AuthForm';
import { motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-black flex overflow-hidden">
      <Toaster position="top-right" />
      {/* Left: Visual */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-brand-900 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div className="absolute inset-0 overflow-hidden">
          {/* Decorative circles */}
          {[...Array(5)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white/5 border border-white/10"
              style={{ width: `${100 + i * 80}px`, height: `${100 + i * 80}px`, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          ))}
        </div>
        <div className="absolute bottom-12 left-12 max-w-md z-10">
          <div className="w-12 h-1 bg-purple-500 rounded mb-6" />
          <h1 className="text-5xl font-black text-white leading-tight mb-4">
            Connecting Talent to Opportunity.
          </h1>
          <p className="text-gray-300 text-lg">
            Start your professional journey with Nigeria's most advanced AI-powered career platform.
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 py-20">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <AuthForm type="register" />
        </motion.div>
      </div>
    </div>
  );
}
