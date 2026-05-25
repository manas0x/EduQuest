'use client';

import { useState, useEffect } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import axios from 'axios';
import { Search, X, MapPin, TrendingUp, DollarSign, Award, Plus, Loader2, Star } from 'lucide-react';
import Link from 'next/link';

export default function CompareUniversitiesPage() {
  const [selectedColleges, setSelectedColleges] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [highlightBest, setHighlightBest] = useState(false);

  useEffect(() => {
    const compareList = JSON.parse(localStorage.getItem('compareColleges') || '[]');
    if (compareList.length > 0) {
      loadInitialColleges(compareList);
    }
  }, []);

  const loadInitialColleges = async (ids: string[]) => {
    try {
      const collegesData = await Promise.all(
        ids.map(async (id) => {
          const res = await axios.get(`/api/colleges/${id}`);
          return res.data;
        })
      );
      setSelectedColleges(collegesData);
    } catch (e) {
      console.error("Failed to load initial comparison colleges");
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery) {
        performSearch();
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const performSearch = async () => {
    setIsSearching(true);
    try {
      const response = await axios.get(`/api/search?q=${searchQuery}`);
      setSearchResults(response.data.results || []);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const addCollege = (college: any) => {
    if (selectedColleges.length >= 4) {
      alert("You can compare up to 4 institutions at a time.");
      return;
    }
    if (selectedColleges.find(c => c.id === college.id || c.slug === college.id)) return;
    
    const compareList = JSON.parse(localStorage.getItem('compareColleges') || '[]');
    if (!compareList.includes(college.id)) {
      localStorage.setItem('compareColleges', JSON.stringify([...compareList, college.id]));
    }
    
    // Fetch full details for comparison
    fetchCollegeDetails(college.id);
    setSearchQuery("");
    setSearchResults([]);
  };

  const fetchCollegeDetails = async (id: string) => {
    try {
      const res = await axios.get(`/api/colleges/${id}`);
      setSelectedColleges(prev => [...prev, res.data]);
    } catch (e) {
      console.error("Failed to fetch college details");
    }
  };

  const removeCollege = (id: string) => {
    const compareList = JSON.parse(localStorage.getItem('compareColleges') || '[]');
    const newList = compareList.filter((cid: string) => cid !== id);
    localStorage.setItem('compareColleges', JSON.stringify(newList));
    setSelectedColleges(prev => prev.filter(c => c.id !== id || c.slug !== id));
  };

  const getBestValue = (key: string, isMin: boolean = false) => {
    if (selectedColleges.length < 2) return null;
    const values = selectedColleges.map(c => c[key]).filter(v => v !== null && v !== undefined);
    if (values.length === 0) return null;
    return isMin ? Math.min(...values) : Math.max(...values);
  };

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow w-full max-w-[1400px] mx-auto px-6 md:px-12 py-24">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Compare Institutions</h1>
            <p className="text-lg text-slate-500">Evaluate academic programs, placement records, and campus facilities side-by-side.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-grow lg:flex-grow-0 lg:w-80">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                placeholder="Search to add..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              
              {/* Search Dropdown */}
              {searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-premium z-50 max-h-60 overflow-y-auto overflow-x-hidden">
                  {isSearching ? (
                    <div className="p-4 flex items-center justify-center gap-2 text-slate-400">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-xs font-bold">Searching...</span>
                    </div>
                  ) : searchResults.length > 0 ? (
                    <ul className="divide-y divide-slate-50">
                      {searchResults.map((result) => (
                        <li key={result.id}>
                          <button 
                            onClick={() => addCollege(result)}
                            className="w-full text-left p-4 hover:bg-slate-50 flex flex-col transition-colors group"
                          >
                            <span className="font-bold text-slate-900 group-hover:text-primary">{result.name}</span>
                            <span className="text-xs text-slate-400">{result.city}, {result.state}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-center text-xs text-slate-400">No institutions found</div>
                  )}
                </div>
              )}
            </div>
            
            <label className="flex items-center gap-3 cursor-pointer bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors">
              <input 
                type="checkbox"
                className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary/20"
                checked={highlightBest}
                onChange={(e) => setHighlightBest(e.target.checked)}
              />
              <span className="text-sm font-bold text-slate-700">Highlight best</span>
            </label>
          </div>
        </div>

        {/* Comparison Grid */}
        {selectedColleges.length > 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-premium overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="p-8 w-1/5 min-w-[250px] font-bold text-slate-400 uppercase tracking-widest text-xs">Comparison Metric</th>
                    {selectedColleges.map(college => (
                      <th key={college.id} className="p-8 w-1/5 min-w-[250px] border-l border-slate-100 relative group">
                        <button 
                          onClick={() => removeCollege(college.id)}
                          className="absolute top-4 right-4 p-1 text-slate-300 hover:text-red-500 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        <div className="flex flex-col items-center text-center">
                          <div className="w-16 h-16 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100 mb-4 flex items-center justify-center overflow-hidden">
                            {college.image ? (
                              <img src={college.image} alt={college.name} className="max-w-full max-h-full object-contain" />
                            ) : (
                              <div className="w-full h-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">{college.name.charAt(0)}</div>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-1 leading-snug line-clamp-2">{college.name}</h3>
                          <p className="text-xs text-slate-400 font-medium flex items-center justify-center gap-1">
                            <MapPin className="w-3 h-3" /> {college.city}
                          </p>
                        </div>
                      </th>
                    ))}
                    {/* Empty Slots */}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <th key={`empty-${i}`} className="p-8 w-1/5 min-w-[250px] border-l border-slate-100 bg-slate-50/20">
                        <div className="flex flex-col items-center justify-center text-center py-8 opacity-20 group">
                           <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center mb-4">
                             <Plus className="w-6 h-6 text-slate-300" />
                           </div>
                           <p className="text-xs font-bold text-slate-400">Add institution</p>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {/* Rating */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-8 font-bold text-slate-900">
                       <div className="flex items-center gap-2">
                         <Star className="w-4 h-4 text-amber-400" /> Rating
                       </div>
                    </td>
                    {selectedColleges.map(college => {
                      const isBest = highlightBest && college.rating === getBestValue('rating');
                      return (
                        <td key={college.id} className={`p-8 border-l border-slate-100 ${isBest ? 'bg-amber-50/50' : ''}`}>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xl font-bold text-slate-900">{college.rating}</span>
                            <span className="text-slate-400 text-sm">/ 5.0</span>
                            {isBest && <Award className="w-4 h-4 text-amber-500" />}
                          </div>
                        </td>
                      );
                    })}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <td key={`empty-td-${i}`} className="p-8 border-l border-slate-100 bg-slate-50/10"></td>
                    ))}
                  </tr>

                  {/* NIRF Rank */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-8 font-bold text-slate-900">
                       <div className="flex items-center gap-2">
                         <Award className="w-4 h-4 text-amber-500" /> NIRF Rank
                       </div>
                    </td>
                    {selectedColleges.map(college => {
                      const isBest = highlightBest && college.nirfRank === getBestValue('nirfRank', true);
                      return (
                        <td key={college.id} className={`p-8 border-l border-slate-100 ${isBest ? 'bg-amber-50/50' : ''}`}>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xl font-bold text-slate-900">{college.nirfRank || 'N/A'}</span>
                            {isBest && college.nirfRank && <Award className="w-4 h-4 text-amber-500" />}
                          </div>
                        </td>
                      );
                    })}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <td key={`empty-td-nirf-${i}`} className="p-8 border-l border-slate-100 bg-slate-50/10"></td>
                    ))}
                  </tr>
                  
                  {/* Fees */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-8 font-bold text-slate-900">
                       <div className="flex items-center gap-2">
                         <DollarSign className="w-4 h-4 text-emerald-500" /> Annual Fees
                       </div>
                    </td>
                    {selectedColleges.map(college => {
                      const isBest = highlightBest && college.fees === getBestValue('fees', true);
                      return (
                        <td key={college.id} className={`p-8 border-l border-slate-100 ${isBest ? 'bg-emerald-50/50' : ''}`}>
                          <div className="text-lg font-bold text-slate-900">₹{college.fees?.toLocaleString('en-IN') || 'N/A'}</div>
                          <div className="text-xs text-slate-400 font-medium">approx.</div>
                        </td>
                      );
                    })}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <td key={`empty-td-fees-${i}`} className="p-8 border-l border-slate-100 bg-slate-50/10"></td>
                    ))}
                  </tr>

                  {/* Placement Rate */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-8 font-bold text-slate-900">
                       <div className="flex items-center gap-2">
                         <TrendingUp className="w-4 h-4 text-indigo-500" /> Placement Rate
                       </div>
                    </td>
                    {selectedColleges.map(college => {
                      const isBest = highlightBest && college.placementRate === getBestValue('placementRate');
                      return (
                        <td key={college.id} className={`p-8 border-l border-slate-100 ${isBest ? 'bg-indigo-50/50' : ''}`}>
                          <div className="text-xl font-bold text-slate-900">{college.placementRate || 'N/A'}%</div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
                             <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${college.placementRate || 0}%` }}></div>
                          </div>
                        </td>
                      );
                    })}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <td key={`empty-td-placement-${i}`} className="p-8 border-l border-slate-100 bg-slate-50/10"></td>
                    ))}
                  </tr>

                  {/* Avg Package */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-8 font-bold text-slate-900">
                       <div className="flex items-center gap-2">
                         <DollarSign className="w-4 h-4 text-primary" /> Avg Package
                       </div>
                    </td>
                    {selectedColleges.map(college => {
                      const isBest = highlightBest && college.avgPackage === getBestValue('avgPackage');
                      return (
                        <td key={college.id} className={`p-8 border-l border-slate-100 ${isBest ? 'bg-primary/5' : ''}`}>
                          <div className="text-lg font-bold text-slate-900">₹{college.avgPackage || 'N/A'} LPA</div>
                        </td>
                      );
                    })}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <td key={`empty-td-pkg-${i}`} className="p-8 border-l border-slate-100 bg-slate-50/10"></td>
                    ))}
                  </tr>

                  {/* Actions */}
                  <tr>
                    <td className="p-8 border-r border-slate-100"></td>
                    {selectedColleges.map(college => (
                      <td key={college.id} className="p-8 border-l border-slate-100 text-center">
                        <Link 
                          href={`/university/${college.slug}`}
                          className="block w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors shadow-lg"
                        >
                          View Profile
                        </Link>
                      </td>
                    ))}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <td key={`empty-td-action-${i}`} className="p-8 border-l border-slate-100 bg-slate-50/10"></td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] border-2 border-dashed border-slate-200 p-24 text-center">
             <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
               <Plus className="w-10 h-10 text-slate-300" />
             </div>
             <h2 className="text-3xl font-bold text-slate-900 mb-4">No institutions selected</h2>
             <p className="text-slate-500 max-w-md mx-auto mb-10 text-lg">Use the search box above to find and add institutions you'd like to compare side-by-side.</p>
             <Link href="/colleges" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
               Browse full directory
             </Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
