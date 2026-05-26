'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Bookmark, FileText, MessageSquare, Settings } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export function SubNavbar() {
  const pathname = usePathname();

  const links = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Saved', href: '/dashboard/saved', icon: Bookmark },
    { name: 'Applications', href: '/dashboard/applications', icon: FileText },
    { name: 'Reviews', href: '/dashboard/reviews', icon: MessageSquare },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="lg:hidden w-full bg-white border-b border-slate-200 overflow-x-auto scrollbar-none sticky top-[72px] z-30">
      <div className="flex px-4 min-w-max gap-2 py-3">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          
          return (
            <Link
              key={link.name}
              href={link.href}
              className={twMerge(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm border",
                isActive 
                  ? "bg-slate-900 text-white border-slate-900" 
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {link.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
