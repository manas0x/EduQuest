"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, MapPin, ChevronRight, Loader2, Trash2 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import useSWR from 'swr';
import { useState } from 'react';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function SavedCollegesPage() {
  const { status } = useSession();
  const { data: dashboardData, isLoading, mutate } = useSWR('/api/dashboard', fetcher);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const handleRemove = async (collegeId: string) => {
    setRemovingId(collegeId);
    try {
      await fetch('/api/save-college', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collegeId }),
      });
      // Re-fetch data
      mutate();
    } catch (error) {
      console.error(error);
    } finally {
      setRemovingId(null);
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const savedColleges = dashboardData?.savedColleges || [];

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col gap-10">
      <motion.header variants={fadeIn} className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Saved Colleges</h1>
        <p className="text-slate-500">Your personalized shortlist of potential institutions.</p>
      </motion.header>

      <motion.section variants={fadeIn}>
        {savedColleges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedColleges.map((savedItem: any) => (
              <div key={savedItem.id} className="group bg-white border border-slate-200 rounded-3xl p-5 flex flex-col gap-5 hover:shadow-hover hover:-translate-y-1 transition-all duration-300 relative">
                <button 
                  onClick={() => handleRemove(savedItem.college.id)}
                  disabled={removingId === savedItem.college.id}
                  className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm disabled:opacity-50"
                  title="Remove from saved"
                >
                  {removingId === savedItem.college.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                </button>
                
                <div className="w-full h-40 rounded-2xl bg-slate-100 overflow-hidden shrink-0 relative">
                  <img alt={savedItem.college.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={savedItem.college.image || "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=400&auto=format&fit=crop"} />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md shadow-sm">
                      {savedItem.college.rating} ⭐
                    </span>
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col min-w-0">
                  <h3 className="text-lg font-bold text-slate-900 truncate mb-1" title={savedItem.college.name}>{savedItem.college.name}</h3>
                  <p className="text-sm font-medium text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {savedItem.college.city}, {savedItem.college.state}
                  </p>
                </div>
                
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="text-sm font-bold text-slate-900">
                    ₹{savedItem.college.fees.toLocaleString()}<span className="text-xs font-medium text-slate-500">/yr</span>
                  </div>
                  <Link href={`/university/${savedItem.college.slug || savedItem.college.id}`} className="text-sm font-bold text-primary hover:text-indigo-700 flex items-center gap-1 transition-colors">
                    View Details <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-4">
              <Bookmark className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No saved colleges yet</h3>
            <p className="text-slate-500 mb-6 max-w-sm mx-auto">Start exploring and save the colleges you're interested in to build your personalized list.</p>
            <Link href="/colleges" className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-indigo-600 shadow-sm">
              Explore Colleges
            </Link>
          </div>
        )}
      </motion.section>
    </motion.div>
  );
}
