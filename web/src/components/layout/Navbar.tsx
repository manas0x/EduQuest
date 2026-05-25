'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, LogIn, Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { twMerge } from 'tailwind-merge';

export function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { name: 'Colleges', href: '/colleges' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Compare', href: '/compare' },
    { name: 'Scholarships', href: '/scholarships' },
    { name: 'Top 100 NIRF', href: '/top-100-nirf-colleges-2025' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300 w-full glass">
      <div className="flex justify-between items-center w-full px-6 md:px-12 max-w-7xl mx-auto h-[72px]">
        
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white shadow-soft group-hover:shadow-primary/20 transition-all duration-300 group-hover:scale-105">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              EduQuest
            </span>
          </Link>

          <nav className="hidden md:flex gap-1 relative">
            {links.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={twMerge(
                    "relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 hover:text-slate-900",
                    isActive ? "text-primary" : "text-slate-500"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {status === 'loading' ? (
            <div className="h-10 w-24 bg-slate-100 animate-pulse rounded-full"></div>
          ) : session?.user ? (
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white text-sm font-bold">
                  {session.user.name?.charAt(0) || session.user.email?.charAt(0) || 'U'}
                </div>
                <span className="text-sm font-medium text-slate-700">{session.user.name || session.user.email?.split('@')[0]}</span>
              </div>
              <button 
                onClick={() => signOut({ callbackUrl: '/' })}
                className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors"
              >
                Log out
              </button>
            </div>
          ) : (
            <>
              <Link 
                href="/auth/login" 
                className="hidden md:flex items-center gap-2 text-slate-500 font-medium text-sm hover:text-slate-900 transition-colors px-4 py-2"
              >
                <LogIn className="w-4 h-4" />
                Log in
              </Link>
              <Link 
                href="/auth/register" 
                className="hidden md:flex group relative items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 hover:shadow-hover hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                <Sparkles className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                Get Started
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-2">
              {links.map((link) => {
                const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={twMerge(
                      "px-4 py-3 rounded-xl text-base font-medium transition-colors",
                      isActive ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="h-px bg-slate-100 my-2" />
              {session?.user ? (
                <div className="flex flex-col gap-2 mt-2 px-4 py-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white text-lg font-bold">
                      {session.user.name?.charAt(0) || session.user.email?.charAt(0) || 'U'}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900">{session.user.name}</span>
                      <span className="text-xs text-slate-500">{session.user.email}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setIsMobileMenuOpen(false); signOut({ callbackUrl: '/' }); }}
                    className="w-full text-left text-sm font-medium text-red-600 hover:text-red-700 py-2"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <>
                  <Link 
                    href="/auth/login" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 text-slate-600 font-medium text-base hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors"
                  >
                    <LogIn className="w-5 h-5" />
                    Log in
                  </Link>
                  <Link 
                    href="/auth/register" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-xl font-medium text-base mt-2"
                  >
                    <Sparkles className="w-5 h-5 text-primary" />
                    Get Started
                  </Link>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
