'use client';

import { useState, useEffect } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import axios from 'axios';
import { Search, Award, Calendar, DollarSign, ArrowRight, Loader2, Filter } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function ScholarshipsPage() {
  const [scholarships, setScholarships] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/scholarships');
      setScholarships(response.data.data || []);
    } catch (error) {
      console.error("Failed to fetch scholarships:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredScholarships = scholarships.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.eligibility.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (s.college?.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        {/* Header Section */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto mb-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">Scholarships & <span className="text-primary">Financial Aid</span></h1>
            <p className="text-lg text-slate-500">Discover opportunities to fund your education. We aggregate the latest merit-based and need-based scholarships for students in India.</p>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                placeholder="Search by title, eligibility, or university..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 font-bold text-slate-700">
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>
        </section>

        {/* Scholarships Grid */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-80 bg-slate-50 rounded-[2.5rem] animate-pulse border border-slate-100"></div>
              ))}
            </div>
          ) : filteredScholarships.length > 0 ? (
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredScholarships.map((s) => (
                <motion.div key={s.id} variants={fadeUp} className="group flex flex-col bg-white rounded-[2.5rem] border border-slate-200 p-8 hover:shadow-hover hover:border-primary/20 transition-all duration-300">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                    <Award className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug min-h-[3.5rem] line-clamp-2">{s.title}</h3>
                  
                  <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
                    <DollarSign className="w-4 h-4 text-emerald-500" />
                    <span className="font-bold text-slate-900">{s.amount}</span>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-4 mb-8 flex-grow">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Eligibility</p>
                    <p className="text-sm text-slate-600 line-clamp-3">{s.eligibility}</p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                      <Calendar className="w-4 h-4" />
                      {s.deadline ? new Date(s.deadline).toLocaleDateString() : 'Rolling Basis'}
                    </div>
                    {s.college && (
                       <Link href={`/university/${s.college.slug}`} className="text-xs font-bold text-primary hover:underline">
                         {s.college.name}
                       </Link>
                    )}
                  </div>
                  
                  <button className="w-full mt-6 bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 text-sm shadow-lg group/btn">
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="py-32 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
              <Award className="w-16 h-16 text-slate-200 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-slate-900 mb-2">No scholarships found</h2>
              <p className="text-slate-500">Try adjusting your search terms or filters.</p>
            </div>
          )}
        </section>

        {/* Global Opportunities Banner */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto mt-24">
          <div className="relative rounded-[3rem] overflow-hidden bg-slate-900 p-12 md:p-20 text-white text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-indigo-500/10 to-transparent"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Can't find a matching scholarship?</h2>
              <p className="text-slate-300 text-lg mb-10">Our advisors can help you find institutional and external funding tailored to your profile.</p>
              <button className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-slate-50 transition-all shadow-xl hover:scale-105">
                Talk to an Advisor
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
