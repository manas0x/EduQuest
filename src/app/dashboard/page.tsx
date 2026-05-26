'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, FileText, History, MapPin, ArrowRight, ChevronRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const { data: dashboardData, isLoading } = useSWR('/api/dashboard', fetcher);

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Please log in to view your dashboard</h2>
        <Link href="/auth/login" className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors">
          Log in to EduQuest
        </Link>
      </div>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col gap-10">
      {/* Page Header */}
      <motion.header variants={fadeIn} className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Overview</h1>
        <p className="text-slate-500">Here's a snapshot of your academic journey.</p>
      </motion.header>

      {/* Bento Grid Structure */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Profile Summary */}
        <div className="col-span-1 md:col-span-12 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden group shadow-soft hover:shadow-hover transition-all duration-300">
          <div className="flex items-center gap-5 z-10">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white font-bold text-xl shadow-inner">
              {session?.user?.name?.charAt(0) || session?.user?.email?.charAt(0) || 'U'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-1">{session?.user?.name || session?.user?.email?.split('@')[0]}</h2>
              <p className="text-sm font-medium text-slate-500">{session?.user?.email}</p>
            </div>
          </div>
          <div className="w-full md:w-5/12 flex flex-col gap-3 z-10 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex justify-between items-center text-sm font-bold text-slate-700">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Profile Completion</span>
              <span className="text-emerald-600">85%</span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full w-[85%] transition-all duration-1000 ease-out"></div>
            </div>
            <Link className="text-xs font-semibold text-primary hover:text-indigo-700 transition-colors mt-1 self-end flex items-center gap-1" href="/dashboard/settings">
              Complete Profile <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Quick Stats 1: Saved Colleges */}
        <div className="col-span-1 md:col-span-6 lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-hover transition-all duration-300 group">
          <div className="flex justify-between items-start mb-8">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
              <Bookmark className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full uppercase tracking-wider">Active</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Saved Colleges</p>
            <h3 className="text-4xl font-bold tracking-tight text-slate-900">{dashboardData?.savedColleges?.length || 0}</h3>
          </div>
        </div>

        {/* Quick Stats 2: Applications/Leads */}
        <div className="col-span-1 md:col-span-6 lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-hover transition-all duration-300 group">
          <div className="flex justify-between items-start mb-8">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform duration-300">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full uppercase tracking-wider">In Progress</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Requested Info</p>
            <h3 className="text-4xl font-bold tracking-tight text-slate-900">{dashboardData?.leads?.length || 0}</h3>
          </div>
        </div>

        {/* Recent Searches List */}
        <div className="col-span-1 md:col-span-12 lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col">
          <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
            <History className="w-4 h-4 text-slate-400" />
            Recent Searches
          </h3>
          <ul className="flex flex-col flex-1 justify-start">
            {dashboardData?.recentSearches?.length > 0 ? (
              dashboardData.recentSearches.slice(0, 4).map((search: any) => (
                <li key={search.id} className="flex items-center justify-between py-3 group cursor-pointer hover:bg-slate-50 -mx-4 px-4 transition-colors rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-primary transition-colors" />
                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{search.query}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </li>
              ))
            ) : (
              <li className="text-sm text-slate-500 py-3">No recent searches.</li>
            )}
          </ul>
        </div>
      </motion.div>

      {/* Saved Colleges Section */}
      <motion.section variants={fadeIn} className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Saved Colleges</h2>
          <Link className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1" href="/dashboard/saved">
            View directory <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dashboardData?.savedColleges?.length > 0 ? (
            dashboardData.savedColleges.map((savedItem: any) => (
              <div key={savedItem.id} className="group bg-white border border-slate-200 rounded-3xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:shadow-hover hover:-translate-y-1 transition-all duration-300">
                <div className="w-full sm:w-28 h-24 rounded-2xl bg-slate-100 overflow-hidden shrink-0">
                  <img alt={savedItem.college.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={savedItem.college.image || "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=400&auto=format&fit=crop"} />
                </div>
                <div className="flex-1 flex flex-col min-w-0">
                  <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">College</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 truncate">{savedItem.college.name}</h3>
                  <p className="text-sm font-medium text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" /> {savedItem.college.city}, {savedItem.college.state}
                  </p>
                </div>
                <Link href={`/university/${savedItem.college.slug || savedItem.college.id}`} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0 self-end sm:self-center">
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            ))
          ) : (
            <div className="col-span-full p-8 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-500 mb-4">You haven't saved any colleges yet.</p>
              <Link href="/colleges" className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:bg-slate-50">
                Explore Colleges
              </Link>
            </div>
          )}
        </div>
      </motion.section>
    </motion.div>
  );
}
