import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 w-full py-16 px-6 md:px-12 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        <div className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-white group-hover:bg-primary transition-colors duration-300">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              EduQuest
            </span>
          </Link>
          <p className="text-sm font-medium text-slate-400 leading-relaxed max-w-xs">
            Empowering students across India to make confident, data-driven decisions about their educational future.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
            Platform
          </h4>
          <Link href="/about" className="text-sm font-medium hover:text-white transition-colors w-fit">
            About Us
          </Link>
          <Link href="/partnerships" className="text-sm font-medium hover:text-white transition-colors w-fit">
            University Partnerships
          </Link>
          <Link href="/careers" className="text-sm font-medium hover:text-white transition-colors w-fit">
            Careers
          </Link>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
            Support
          </h4>
          <Link href="/contact" className="text-sm font-medium hover:text-white transition-colors w-fit">
            Contact Support
          </Link>
          <Link href="/help" className="text-sm font-medium hover:text-white transition-colors w-fit">
            Help Center
          </Link>
          <Link href="/faq" className="text-sm font-medium hover:text-white transition-colors w-fit">
            FAQ
          </Link>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
            Legal
          </h4>
          <Link href="/privacy" className="text-sm font-medium hover:text-white transition-colors w-fit">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-sm font-medium hover:text-white transition-colors w-fit">
            Terms of Service
          </Link>
        </div>
        
        <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-500">
            © {new Date().getFullYear()} EduQuest India. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm font-medium text-slate-500">
            <span>Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
