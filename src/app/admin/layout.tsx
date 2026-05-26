import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ShieldAlert, Users, GraduationCap, MessageSquare, UserCheck, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== 'ADMIN') {
    // Only allow admins
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Admin Navbar */}
      <header className="bg-slate-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">EduQuest Admin</span>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium">
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/admin" className="text-slate-300 hover:text-white flex items-center gap-2"><LayoutDashboard className="w-4 h-4"/> Overview</Link>
              <Link href="/admin/users" className="text-slate-300 hover:text-white flex items-center gap-2"><Users className="w-4 h-4"/> Users</Link>
              <Link href="/admin/colleges" className="text-slate-300 hover:text-white flex items-center gap-2"><GraduationCap className="w-4 h-4"/> Colleges</Link>
              <Link href="/admin/reviews" className="text-slate-300 hover:text-white flex items-center gap-2"><MessageSquare className="w-4 h-4"/> Reviews</Link>
              <Link href="/admin/leads" className="text-slate-300 hover:text-white flex items-center gap-2"><UserCheck className="w-4 h-4"/> Leads</Link>
            </nav>
            <Link href="/dashboard" className="bg-white/10 px-4 py-2 rounded-full text-white hover:bg-white/20 transition-colors">Exit Admin</Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
