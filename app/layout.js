'use client';
import { useEffect } from 'react';
import { Host_Grotesk } from 'next/font/google';
import './globals.css';
import useAuthStore from '@/store/authStore';
import AIChat from '@/components/AIChat';

const hostGrotesk = Host_Grotesk({
  subsets: ['latin'],
  variable: '--font-host-grotesk',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export default function RootLayout({ children }) {
  const init = useAuthStore((s) => s.init);

  useEffect(() => {
    const unsubscribe = init();
    return () => unsubscribe?.();
  }, [init]);

  return (
    <html lang="en">
      <head>
        <title>E-Job Tracker | AI-Powered Career Intelligence</title>
        <meta name="description" content="Nigeria's most advanced AI-powered job tracking, matching, and career growth platform." />
      </head>
      <body className={`${hostGrotesk.variable} antialiased`}>
        {children}
        <AIChat />
      </body>
    </html>
  );
}
