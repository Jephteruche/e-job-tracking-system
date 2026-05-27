'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, ArrowRight, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { signIn, signUp } from '@/lib/auth';
import useAuthStore from '@/store/authStore';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['student', 'recruiter']),
});

export default function AuthForm({ type = 'login' }) {
  const router = useRouter();
  const setAuth = useAuthStore(s => s.setAuth);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('student');

  const schema = type === 'login' ? loginSchema : registerSchema;
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: 'student' },
  });

  const onSubmit = async (data) => {
    try {
      if (type === 'login') {
        const { user, profile } = await signIn(data);
        setAuth({ user, profile });
        toast.success(`Welcome back, ${profile?.fullName || 'there'}!`);
        router.push(`/dashboard/${profile?.role || 'student'}`);
      } else {
        const { user, profile } = await signUp({ ...data, role });
        setAuth({ user, profile });
        toast.success('Account created! Welcome to E-Job Tracker!');
        router.push(`/dashboard/${role}`);
      }
    } catch (error) {
      const msg = error.code === 'auth/email-already-in-use' ? 'Email already in use.'
        : error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found' ? 'Invalid email or password.'
        : error.code === 'auth/invalid-credential' ? 'Invalid credentials. Check your email and password.'
        : error.message || 'Something went wrong. Please try again.';
      toast.error(msg);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-8">
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-black text-white mb-2">
          {type === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-gray-400">
          {type === 'login' ? 'Login to continue your journey.' : 'Start your AI-powered career journey today.'}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {type === 'register' && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
            <input
              {...register('fullName')}
              type="text"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors"
              placeholder="John Doe"
            />
            {errors.fullName && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.fullName.message}</p>}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
          <input
            {...register('email')}
            type="email"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors"
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
          <div className="relative">
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors pr-14"
              placeholder="••••••••"
            />
            <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.password.message}</p>}
        </div>

        {type === 'register' && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">I am a...</label>
            <div className="grid grid-cols-2 gap-4">
              {['student', 'recruiter'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`p-4 rounded-2xl border transition-all text-center font-bold capitalize ${role === r ? 'bg-brand-600 border-brand-500 text-white' : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}

        {type === 'login' && (
          <div className="text-right">
            <Link href="#" className="text-sm text-brand-400 hover:underline">Forgot password?</Link>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-600 hover:bg-brand-500 text-white py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 group shadow-xl shadow-brand-600/20 disabled:opacity-60"
        >
          {isSubmitting ? <Loader2 className="animate-spin" size={22} /> : (
            <>{type === 'login' ? 'Login' : 'Create Account'} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
          )}
        </button>
      </form>

      <div className="text-center pt-2">
        <p className="text-gray-500">
          {type === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <Link href={type === 'login' ? '/register' : '/login'} className="text-brand-400 font-bold hover:underline">
            {type === 'login' ? 'Sign Up' : 'Login'}
          </Link>
        </p>
      </div>
    </div>
  );
}
