'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { LayoutDashboard, Bookmark, FileText, MessageSquare, Settings, Sparkles, GraduationCap } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { twMerge } from 'tailwind-merge';

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const links = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Saved Colleges', href: '/dashboard/saved', icon: Bookmark },
    { name: 'Applications', href: '/dashboard/applications', icon: FileText },
    { name: 'Reviews', href: '/dashboard/reviews', icon: MessageSquare },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-screen py-6 px-4 bg-slate-50 border-r border-slate-200 w-72 flex-shrink-0 sticky top-0">
      {/* Brand Header */}
      <Link href="/" className="flex items-center gap-2 px-4 mb-8 group">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white shadow-soft group-hover:shadow-primary/20 transition-all duration-300">
          <GraduationCap className="w-5 h-5" />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">
          EduQuest
        </span>
      </Link>

      {/* User Header */}
      <div className="flex items-center gap-3 px-4 mb-8 bg-white border border-slate-200 p-3 rounded-2xl shadow-sm">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white font-bold text-sm shadow-inner flex-shrink-0">
          {session?.user?.name?.charAt(0) || session?.user?.email?.charAt(0) || 'U'}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-bold text-slate-900 truncate">{session?.user?.name || session?.user?.email?.split('@')[0]}</span>
          <span className="text-xs font-medium text-slate-500 truncate">Standard Member</span>
        </div>
      </div>
      
      {/* Navigation Links */}
      <nav className="flex flex-col gap-1 flex-1 relative">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4 mb-2">Menu</div>
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          
          return (
            <Link
              key={link.name}
              href={link.href}
              className={twMerge(
                "relative flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors duration-200 text-sm font-medium",
                isActive ? "text-primary" : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-white border border-slate-200 shadow-sm rounded-xl -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={twMerge("w-5 h-5", isActive ? "text-primary" : "text-slate-400")} />
              {link.name}
            </Link>
          );
        })}
        
        <div className="mt-auto">
          <Link
            href="/dashboard/settings"
            className={twMerge(
              "relative flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors duration-200 text-sm font-medium",
              pathname === '/dashboard/settings' ? "text-primary bg-white border border-slate-200 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            )}
          >
            <Settings className={twMerge("w-5 h-5", pathname === '/dashboard/settings' ? "text-primary" : "text-slate-400")} />
            Settings
          </Link>
        </div>
      </nav>
    </aside>
  );
}
