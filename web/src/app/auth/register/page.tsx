"use client";

import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { GraduationCap, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'An error occurred during registration.');
        return;
      }

      // Automatically sign in the user after successful registration
      const signInRes = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (signInRes?.error) {
        setError('Registered successfully, but failed to log in.');
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    signIn('google', { callbackUrl: '/dashboard' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-6 pt-32">
        {/* Main Container */}
        <main className="w-full max-w-[1280px] mx-auto bg-white rounded-3xl shadow-soft flex flex-col md:flex-row overflow-hidden min-h-[700px] border border-slate-200">

          {/* Left Side: Register Form */}
          <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white z-10 relative">
            <div className="max-w-md w-full mx-auto md:mx-0">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Create an account</h1>
              <p className="text-sm font-medium text-slate-500 mb-10">Start your academic journey with us today.</p>

              {/* Social Login */}
              <div className="flex flex-col gap-4 mb-8">
                <button 
                  onClick={handleGoogleSignup}
                  className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 rounded-xl py-3 px-6 hover:bg-slate-50 transition-colors shadow-sm text-sm font-bold text-slate-700"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                  </svg>
                  Sign up with Google
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">or sign up with email</span>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="name">Full Name</label>
                  <input className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all outline-none placeholder:text-slate-400" id="name" name="name" placeholder="John Doe" required type="text" disabled={loading} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="email">Email</label>
                  <input className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all outline-none placeholder:text-slate-400" id="email" name="email" placeholder="Enter your email" required type="email" disabled={loading} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="password">Password</label>
                  <input className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all outline-none placeholder:text-slate-400" id="password" name="password" placeholder="••••••••" required type="password" minLength={6} disabled={loading} />
                </div>
                <div className="pt-4">
                  <button 
                    className="w-full flex justify-center items-center py-3.5 px-6 rounded-xl shadow-sm text-sm font-bold text-white bg-slate-900 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed" 
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create account'}
                  </button>
                </div>
              </form>

              <p className="mt-10 text-center text-sm font-medium text-slate-500">
                Already have an account?
                <Link className="ml-1.5 font-bold text-indigo-600 hover:text-indigo-700 transition-colors" href="/auth/login">Log in</Link>
              </p>
            </div>
          </div>

          {/* Right Side: Image/Branding */}
          <div className="hidden md:block w-1/2 relative bg-slate-900 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/90 via-slate-900/30 to-transparent z-10"></div>
            <img alt="Students walking on a modern university campus." className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-80 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSflcye_zXvwxbq3qbf8MwGCnHbHNJKDPB9Zp--2vlfa37sCjtulfr-4Iyukc4qOJVpiAJHAL4437y0EtN4yzK8cSU4Tq5ek2QDIRQDr1Sy0N5Pmy055G_7G_2iq1cRMKxITzPIrvqR2pVTHnjjAEjAjPASRGB9gk2WtQGTYP3I1LNORmmEp2_szOKc6_dI1HK3NlBu_g5R2yRXqJWSsX2wRnIjlEIfRXryKlKC7osehltvgD0gTnCk4rJA8Cw1FrbM9n7f1dIGsTt" />

            <div className="absolute bottom-0 right-0 p-16 z-20 text-white text-right">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md mb-6 border border-white/20">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-4xl font-bold mb-3 tracking-tight">Your Academic Journey.</h3>
              <p className="text-lg text-slate-300 max-w-md ml-auto">Streamlined management for prospective students, educators, and institutions.</p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
