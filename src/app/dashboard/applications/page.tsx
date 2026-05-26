"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle2, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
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

export default function ApplicationsPage() {
  const { status } = useSession();
  const { data: dashboardData, isLoading } = useSWR('/api/dashboard', fetcher);

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const applications = dashboardData?.data?.applications || [];
  const total = applications.length;
  const pending = applications.filter((a: any) => a.status === 'PENDING_REVIEW').length;
  const accepted = applications.filter((a: any) => a.status === 'ACCEPTED').length;

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col gap-10">
      <motion.header variants={fadeIn} className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Applications</h1>
        <p className="text-slate-500">Track the status of your university applications in one place.</p>
      </motion.header>

      <motion.section variants={fadeIn} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 flex flex-col shadow-soft">
          <span className="text-3xl font-bold text-slate-900 mb-1">{total}</span>
          <span className="text-sm font-medium text-slate-500">Total Applications</span>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 flex flex-col shadow-soft">
          <span className="text-3xl font-bold text-amber-500 mb-1">{pending}</span>
          <span className="text-sm font-medium text-slate-500">Pending Review</span>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 flex flex-col shadow-soft">
          <span className="text-3xl font-bold text-emerald-500 mb-1">{accepted}</span>
          <span className="text-sm font-medium text-slate-500">Acceptances</span>
        </div>
      </motion.section>

      <motion.section variants={fadeIn} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Institution</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Course</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Submitted On</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.length > 0 ? (
                applications.map((app: any) => (
                  <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-5 px-6">
                      <div className="font-bold text-slate-900">{app.college?.name}</div>
                    </td>
                    <td className="py-5 px-6">
                      <div className="text-sm font-medium text-slate-600">{app.courseName}</div>
                    </td>
                    <td className="py-5 px-6">
                      <div className="text-sm text-slate-500">{new Date(app.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="py-5 px-6">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold
                        ${app.status === 'PENDING_REVIEW' ? 'bg-amber-50 text-amber-700' : ''}
                        ${app.status === 'ACCEPTED' ? 'bg-emerald-50 text-emerald-700' : ''}
                        ${app.status === 'ACTION_REQUIRED' ? 'bg-red-50 text-red-700' : ''}
                        ${app.status === 'REJECTED' ? 'bg-slate-100 text-slate-700' : ''}
                      `}>
                        {app.status === 'PENDING_REVIEW' && <Clock className="w-3.5 h-3.5" />}
                        {app.status === 'ACCEPTED' && <CheckCircle2 className="w-3.5 h-3.5" />}
                        {app.status === 'ACTION_REQUIRED' && <AlertCircle className="w-3.5 h-3.5" />}
                        {app.status.replace('_', ' ')}
                      </div>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <button className="text-sm font-bold text-primary hover:text-indigo-700 transition-colors">
                        View Status
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    No applications found. You haven't started any applications yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.section>
      
      <motion.div variants={fadeIn} className="bg-slate-900 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
        <div className="relative z-10 flex flex-col gap-2">
          <h3 className="text-xl font-bold text-white">Need help with applications?</h3>
          <p className="text-slate-300 text-sm max-w-md">Our premium counselors can guide you through the essay writing and application submission process.</p>
        </div>
        <button className="relative z-10 whitespace-nowrap bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors flex items-center gap-2 text-sm shadow-lg">
          Talk to a Counselor <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </motion.div>
  );
}
