"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Edit3, MapPin, ChevronRight, Loader2 } from 'lucide-react';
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

export default function ReviewsPage() {
  const { status } = useSession();
  const { data: dashboardData, isLoading } = useSWR('/api/dashboard', fetcher);

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const reviews = dashboardData?.data?.reviews || [];
  const total = reviews.length;
  const avgRating = total > 0 ? (reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / total).toFixed(1) : "0.0";

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col gap-10">
      <motion.header variants={fadeIn} className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Reviews</h1>
        <p className="text-slate-500">Manage your college ratings and help other students.</p>
      </motion.header>

      <motion.div variants={fadeIn} className="flex flex-col md:flex-row gap-4 mb-2">
        <div className="bg-white px-6 py-5 rounded-2xl border border-slate-200 shadow-soft flex-1 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Reviews</p>
            <p className="text-3xl font-bold text-slate-900">{total}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white px-6 py-5 rounded-2xl border border-slate-200 shadow-soft flex-1 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Average Rating Given</p>
            <p className="text-3xl font-bold text-slate-900">{avgRating}<span className="text-lg text-slate-400">/5</span></p>
          </div>
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
            <Star className="w-6 h-6 fill-current" />
          </div>
        </div>
      </motion.div>

      <motion.section variants={fadeIn} className="flex flex-col gap-6">
        {reviews.length > 0 ? (
          reviews.map((review: any) => (
            <div key={review.id} className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-soft hover:shadow-hover transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{review.college?.name}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-500 mt-1">
                      <span>{review.college?.city}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600">
                        Published
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-lg shrink-0 self-start md:self-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`} />
                  ))}
                </div>
              </div>
              
              <p className="text-slate-600 leading-relaxed text-sm">
                "{review.comment}"
              </p>
              
              <div className="flex justify-end gap-3 pt-2">
                <button className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1.5">
                  <Edit3 className="w-4 h-4" /> Edit
                </button>
                <Link href={`/university/${review.college?.slug || review.collegeId}`} className="px-4 py-2 text-sm font-bold text-primary bg-primary/10 hover:bg-primary/20 rounded-xl transition-colors flex items-center gap-1.5">
                  View College <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-500 mb-4">You haven't written any reviews yet.</p>
            <Link href="/colleges" className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:bg-indigo-600">
              Find Colleges to Review
            </Link>
          </div>
        )}
      </motion.section>
    </motion.div>
  );
}
