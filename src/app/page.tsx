'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, ArrowRight, Star, TrendingUp, Users, BookOpen, ChevronRight, Loader2, Sparkles, Award } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import axios from "axios";

const heroImages = [
  // University campus building exterior
  "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2070&auto=format&fit=crop",
  // Students studying together in library
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
  // College lecture hall / classroom
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=2070&auto=format&fit=crop",
  // University corridor / campus walkway
  "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop",
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [featuredColleges, setFeaturedColleges] = useState<any[]>([
    {
      id: "IIT-Madras-Indian-Institute-of-Technology-IITM-Chennai---4052",
      slug: "IIT-Madras-Indian-Institute-of-Technology-IITM-Chennai---4052",
      name: "Indian Institute of Technology Madras (IITM)",
      city: "Chennai",
      state: "Tamil Nadu",
      fees: 242000,
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop",
      logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716289702623.png",
      tags: ["NIRF #1", "Government"]
    },
    {
      id: "IIT-Delhi-Indian-Institute-of-Technology-IITD-New-Delhi---4051",
      slug: "IIT-Delhi-Indian-Institute-of-Technology-IITD-New-Delhi---4051",
      name: "Indian Institute of Technology Delhi (IITD)",
      city: "New Delhi",
      state: "Delhi",
      fees: 229000,
      rating: 4.0,
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
      logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716288253071.png",
      tags: ["NIRF #2", "Government"]
    },
    {
      id: "IIT-Bombay-Indian-Institute-of-Technology-IITB-Mumbai---4053",
      slug: "IIT-Bombay-Indian-Institute-of-Technology-IITB-Mumbai---4053",
      name: "Indian Institute of Technology Bombay (IITB)",
      city: "Mumbai",
      state: "Maharashtra",
      fees: 320000,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop",
      logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716286589750.png",
      tags: ["NIRF #3", "Government"]
    }
  ]);
  const [topRankedColleges, setTopRankedColleges] = useState<any[]>([]);
  const [trendingColleges, setTrendingColleges] = useState<any[]>([]);
  const [courseCategories, setCourseCategories] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop";
  };

  useEffect(() => {
    const heroInterval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    const fetchHomeData = async () => {
      try {
        const response = await axios.get('/api/home-data');
        const data = response.data;
        if (data.topRankedColleges) setTopRankedColleges(data.topRankedColleges);
        if (data.trendingColleges) setTrendingColleges(data.trendingColleges);
        if (data.courseCategories) setCourseCategories(data.courseCategories);
      } catch (error) {
        console.error("Failed to fetch home page data via server endpoint:", error);
      }
    };

    fetchHomeData();

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      clearInterval(heroInterval);
    };
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsSearching(true);
      try {
        const response = await axios.get(`/api/search?q=${searchQuery}`);
        setSearchResults(response.data.results || []);
        setShowDropdown(true);
      } catch (error) {
        console.error("Search failed:", error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setShowDropdown(true);

    try {
      const response = await axios.get(`/api/search?q=${searchQuery}`);
      setSearchResults(response.data.results || []);
    } catch (error) {
      console.error("Search failed:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

          <div className="px-6 md:px-12 max-w-7xl mx-auto relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
                <Sparkles className="w-4 h-4" />
                <span>EduQuest 2.0 is now live</span>
              </motion.div>

              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Find the right college for your <span className="text-primary">future</span>
              </motion.h1>

              <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                Discover top institutions, compare academic programs, and make data-driven decisions with our premium educational platform.
              </motion.p>

              <motion.div variants={fadeIn} className="max-w-2xl mx-auto relative group" ref={dropdownRef}>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-indigo-500/20 rounded-2xl blur-xl transition-all duration-500 group-hover:blur-2xl opacity-50" />
                <form onSubmit={handleSearch} className="relative flex items-center bg-white rounded-2xl shadow-premium p-1.5 md:p-2 border border-slate-100 transition-all duration-300 z-10 w-full">
                  <div className="pl-2 md:pl-4 text-slate-400 shrink-0">
                    <Search className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <input
                    className="flex-1 bg-transparent border-none outline-none px-2 md:px-4 py-2 md:py-3 text-slate-900 placeholder:text-slate-400 text-sm md:text-base min-w-0"
                    placeholder="Search for colleges..."
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => { if (searchQuery.trim()) setShowDropdown(true); }}
                  />
                  <button type="submit" disabled={isSearching} className="bg-slate-900 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shrink-0">
                    {isSearching ? <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" /> : (
                      <>
                        <span className="hidden sm:inline">Search</span>
                        <Search className="w-4 h-4 sm:hidden" />
                      </>
                    )}
                  </button>
                </form>

                {/* Dropdown Results */}
                {showDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl shadow-premium border border-slate-100 overflow-hidden z-50 text-left max-h-[400px] overflow-y-auto">
                    {isSearching ? (
                      <div className="p-8 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-primary" />
                        <span className="text-sm font-medium">Searching databases...</span>
                      </div>
                    ) : searchResults.length > 0 ? (
                      <ul className="divide-y divide-slate-100">
                        {searchResults.map((result: any) => (
                          <li key={result.id}>
                            <Link href={`/university/${result.slug || result.id}`} className="flex flex-col p-4 hover:bg-slate-50 transition-colors group">
                              <span className="font-bold text-slate-900 group-hover:text-primary transition-colors">{result.name}</span>
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {result.city}, {result.state}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : searchQuery.trim() ? (
                      <div className="p-8 text-center text-slate-500">
                        <p className="font-medium text-slate-900">No results found</p>
                        <p className="text-sm mt-1">Try adjusting your search terms</p>
                      </div>
                    ) : null}
                  </div>
                )}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-20 relative rounded-[2rem] overflow-hidden shadow-premium aspect-video md:aspect-[21/9] w-full max-w-5xl mx-auto border border-white/20 bg-slate-100"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentHeroIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  alt="Students walking on a modern university campus"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={heroImages[currentHeroIndex]}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </section>

        {/* Featured Colleges */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
          >
            <div className="max-w-2xl">
              <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Featured Institutions
              </motion.h2>
              <motion.p variants={fadeIn} className="text-lg text-slate-500 leading-relaxed">
                Explore elite universities meticulously curated by our educational experts for their academic excellence.
              </motion.p>
            </div>
            <motion.div variants={fadeIn}>
              <Link href="/colleges" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors group">
                View Directory <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredColleges.length > 0 ? featuredColleges.map((college, index) => (
              <motion.div
                key={college.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    alt={college.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={college.image || "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop"}
                    onError={handleImageError}
                  />
                  <div className="absolute top-4 left-4 glass px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold text-slate-900 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {college.rating}
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="flex gap-2 mb-4 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tracking-wide uppercase">University</span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tracking-wide uppercase">Research</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-snug">
                    {college.name}
                  </h3>

                  <div className="flex items-center gap-2 text-slate-500 text-sm mb-6 font-medium">
                    <MapPin className="w-4 h-4" /> {college.city}, {college.state}
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-end">
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Tuition</div>
                      <div className="text-lg font-bold text-slate-900">₹{(college.fees || 0).toLocaleString()} <span className="text-sm font-normal text-slate-500">/ yr</span></div>
                    </div>
                    <Link href={`/university/${college.slug || college.id}`} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )) : Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-[450px] bg-slate-50 rounded-3xl animate-pulse border border-slate-100"></div>
            ))}
          </div>
        </section>

        {/* Explore by Program */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
            className="mb-16"
          >
            <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Explore by <span className="text-primary">Program</span>
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-slate-500 leading-relaxed max-w-2xl">
              Choose your career path from hundreds of verified academic programs across India.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {courseCategories.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer"
              >
                <div className="bg-white border border-slate-100 p-6 rounded-[2rem] flex flex-col items-center text-center hover:shadow-premium hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 p-2 mb-4 overflow-hidden border border-slate-50 group-hover:scale-110 transition-transform">
                    <img src={course.logo} alt={course.id} className="w-full h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = 'https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1712826227795.jpeg'; }} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{course.id}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{course.count} Colleges</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Trending Institutions */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Trending <span className="text-secondary">This Week</span>
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed">
                Most visited institutions by students looking for top-tier academic excellence and career prospects.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {trendingColleges.map((college, index) => (
              <motion.div
                key={college.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 group flex flex-col"
              >
                <div className="relative h-48">
                  <img src={college.image} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" alt={college.name} onError={handleImageError} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl p-1.5 shadow-lg overflow-hidden flex items-center justify-center">
                      <img src={college.logo} alt="Logo" className="max-w-full max-h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = 'https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1712826227795.jpeg'; }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-white font-bold text-sm truncate">{college.name}</div>
                      <div className="text-slate-300 text-[10px] font-medium">{college.city}, {college.state}</div>
                    </div>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="font-bold text-slate-900">{college.rating}</span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">NIRF #{college.nirfRank}</div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-4 flex justify-between items-center mb-8">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avg Package</div>
                      <div className="text-lg font-bold text-slate-900">₹{college.avgPackage} LPA</div>
                    </div>
                    <Link href={`/university/${college.id}`} className="w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <Link href={`/university/${college.id}`} className="mt-auto w-full py-4 rounded-2xl bg-slate-900 text-white font-bold text-sm text-center hover:bg-slate-800 transition-colors shadow-lg">View Full Report</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Top Ranked Colleges (NIRF) */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto bg-slate-50/50 rounded-[3rem]">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 px-4"
          >
            <div className="max-w-2xl">
              <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                National Rankings <span className="text-amber-500">(NIRF)</span>
              </motion.h2>
              <motion.p variants={fadeIn} className="text-lg text-slate-500 leading-relaxed">
                Explore institutions that lead the nation in academic quality and research impact as recognized by the Ministry of Education.
              </motion.p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
            {topRankedColleges.length > 0 ? topRankedColleges.map((college, index) => (
              <motion.div
                key={college.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white p-8 rounded-[2.5rem] border border-slate-200 hover:shadow-premium transition-all"
              >
                <div className="absolute top-6 right-8">
                  <div className="bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-amber-200">
                    NIRF #{college.nirfRank}
                  </div>
                </div>

                <div className="w-16 h-16 bg-slate-50 rounded-2xl p-2 mb-8 flex items-center justify-center overflow-hidden border border-slate-100">
                  <img src={college.logo || "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop"} alt={college.name} className="max-w-full max-h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = 'https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1712826227795.jpeg'; }} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1">{college.name}</h3>
                <p className="text-slate-500 text-sm mb-6 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {college.city}, {college.state}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-bold text-slate-900">{college.rating}</span>
                  </div>
                  <Link href={`/university/${college.slug || college.id}`} className="text-primary font-bold text-sm flex items-center gap-1 group/link">
                    Explore <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            )) : Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-64 bg-white/50 rounded-[2.5rem] animate-pulse border border-slate-100"></div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 md:px-12 pb-32 max-w-7xl mx-auto mt-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2.5rem] overflow-hidden bg-slate-900 text-white px-8 py-20 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Ready to shape your academic journey?
              </h2>
              <p className="text-lg text-slate-300 mb-10 max-w-xl mx-auto">
                Join thousands of students who have discovered their dream institutions and accelerated their careers through EduQuest.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link href="/auth/register" className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-slate-50 hover:scale-105 transition-all duration-300 shadow-lg text-center">
                  Create free account
                </Link>
                <Link href="/colleges" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-colors text-center">
                  Explore Directory
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
