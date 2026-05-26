"use client";

import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { GraduationCap, Loader2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call for password reset
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-6 pt-32">
        {/* Main Container */}
        <main className="w-full max-w-[1280px] mx-auto bg-white rounded-3xl shadow-soft flex flex-col md:flex-row overflow-hidden min-h-[700px] border border-slate-200">

          {/* Left Side: Reset Form */}
          <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white z-10 relative">
            <div className="max-w-md w-full mx-auto md:mx-0">
              <Link href="/auth/login" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to login
              </Link>
              
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Reset password</h1>
              <p className="text-sm font-medium text-slate-500 mb-10">
                Enter your email address and we'll send you a link to reset your password.
              </p>

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
                  {error}
                </div>
              )}

              {success ? (
                <div className="p-6 rounded-xl bg-green-50 border border-green-100 text-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-green-900 mb-2">Check your email</h3>
                  <p className="text-sm text-green-700">
                    We've sent password reset instructions to your email address.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReset} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="email">Email</label>
                    <input className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all outline-none placeholder:text-slate-400" id="email" name="email" placeholder="Enter your email" required type="email" disabled={loading} />
                  </div>
                  <div className="pt-4">
                    <button 
                      className="w-full flex justify-center items-center py-3.5 px-6 rounded-xl shadow-sm text-sm font-bold text-white bg-slate-900 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed" 
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send reset link'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Side: Image/Branding */}
          <div className="hidden md:block w-1/2 relative bg-slate-900 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/90 via-slate-900/30 to-transparent z-10"></div>
            <img alt="Students studying together." className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-80 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2incuQln1938EErV-P6rDmZOhmOJyYxmHxWCC4r_L9cBB8ikL7jdaG51oWT5biCk9Pgh_jzkzREKoc4286xRL8aXokPJTrM14cSTkSVvGO9qXeNeEnYKSt7u4xaQvQImlNszVvJmuSWImPXmgHRArnOQDq8BzkwB4GE4XVqmoiLZb1EZ9p0OayEqNg-MA5jUjfSuOYPDwT4Ou2PVVq2CdltEjIsEyfZ0NpWGkXOEZrBfBxcRR_m8NAS0aMsjkhxdi6HfwfIA5jUk0" />

            <div className="absolute bottom-0 right-0 p-16 z-20 text-white text-right">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md mb-6 border border-white/20">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-4xl font-bold mb-3 tracking-tight">Secure & Safe.</h3>
              <p className="text-lg text-slate-300 max-w-md ml-auto">Your academic data and privacy is our top priority at EduQuest.</p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
