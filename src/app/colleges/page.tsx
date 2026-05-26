'use client';

import { useState, useEffect } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FilterPanel } from "@/components/colleges/FilterPanel";
import { CollegeCard } from "@/components/colleges/CollegeCard";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Loader2, Search } from "lucide-react";
import axios from 'axios';

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function CollegesPage() {
  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    location: "",
    minRating: 0,
    category: "",
    maxFees: 1000000,
  });

  useEffect(() => {
    const fetchColleges = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams({
          page: page.toString(),
          limit: "10",
        });
        if (filters.location) queryParams.append("city", filters.location);
        if (filters.minRating > 0) queryParams.append("minRating", filters.minRating.toString());
        if (filters.category) queryParams.append("category", filters.category);
        if (filters.maxFees < 1000000) queryParams.append("maxFees", filters.maxFees.toString());

        const response = await axios.get(`/api/colleges?${queryParams.toString()}`);
        setColleges(response.data.data || []);
        setTotalPages(response.data.meta.totalPages);
        setTotal(response.data.meta.total);
      } catch (error) {
        console.error("Failed to fetch colleges:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchColleges();
  }, [page, filters]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1 w-full px-6 md:px-12 max-w-7xl mx-auto pt-32 pb-20 flex flex-col lg:flex-row gap-12">
        <FilterPanel filters={filters} setFilters={setFilters} />

        <section className="w-full lg:w-3/4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Academic Directory</h1>
              <p className="text-slate-500 mt-2 font-medium">Discover {total} verified institutions for your future</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Sort by</span>
              <select className="bg-white border border-slate-200 rounded-2xl py-2.5 pl-4 pr-10 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer shadow-sm">
                <option>Highest Rated</option>
                <option>Fees: Low to High</option>
                <option>Fees: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-[450px] bg-slate-50 rounded-[2.5rem] animate-pulse border border-slate-100"></div>
              ))}
            </div>
          ) : colleges.length > 0 ? (
            <>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {colleges.map((college) => (
                  <motion.div key={college.id} variants={fadeUp}>
                    <CollegeCard
                      id={college.slug || college.id}
                      name={college.name}
                      location={`${college.city}, ${college.state}`}
                      fees={college.fees}
                      rating={college.rating}
                      imageUrl={college.image || "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop"}
                      tags={["University", "Verified"]}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-20 flex justify-center items-center gap-3">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-2xl bg-white text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`w-12 h-12 flex items-center justify-center rounded-2xl font-bold transition-all shadow-sm ${page === pageNum
                            ? 'bg-slate-900 text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-2xl bg-white text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="py-32 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
              <Search className="w-16 h-16 text-slate-200 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-slate-900 mb-2">No institutions found</h2>
              <p className="text-slate-500">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
