'use client';

import { MapPin, Star, SlidersHorizontal, Search } from 'lucide-react';

export function FilterPanel({ filters, setFilters }: { filters?: any, setFilters?: any }) {
  return (
    <aside className="w-full md:w-1/4 flex-shrink-0">
      <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-6 shadow-soft">
        <div className="flex items-center gap-2 mb-8 pb-4 border-b border-slate-100">
          <SlidersHorizontal className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-slate-900">Filters</h2>
        </div>
        
        {/* Category */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">Category</h3>
          <div className="space-y-3">
            {['Engineering', 'MBA & Business', 'Arts & Design', 'Medical'].map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input 
                    className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-2 focus:ring-primary/20 focus:outline-none checked:border-primary checked:bg-primary transition-all cursor-pointer" 
                    type="checkbox"
                    checked={filters?.category === cat}
                    onChange={() => setFilters?.({ ...filters, category: filters.category === cat ? "" : cat })}
                  />
                  <div className="absolute text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Location */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">Location</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-slate-400" 
              placeholder="Search cities or states" 
              type="text" 
              value={filters?.location || ""}
              onChange={(e) => setFilters?.({ ...filters, location: e.target.value })}
            />
          </div>
        </div>
        
        {/* Fees Range */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">Annual Fees</h3>
          <div className="space-y-4">
            <input 
              className="w-full accent-primary h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer" 
              max="1000000" 
              min="0" 
              step="50000"
              type="range" 
              value={filters?.maxFees ?? 1000000} 
              onChange={(e) => setFilters?.({ ...filters, maxFees: parseInt(e.target.value) })}
            />
            <div className="flex justify-between text-xs font-medium text-slate-500">
              <span>₹0</span>
              <span>Max: ₹{((filters?.maxFees ?? 1000000) / 100000).toFixed(1)}L</span>
            </div>
          </div>
        </div>
        
        {/* Ratings */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">Minimum Rating</h3>
          <div className="space-y-3">
            {[4, 3].map((rating) => (
              <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  className="appearance-none w-5 h-5 border-2 border-slate-300 rounded-full checked:border-primary checked:border-[6px] transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20" 
                  name="rating" 
                  type="radio"
                  checked={filters?.minRating === rating}
                  onChange={() => setFilters?.({ ...filters, minRating: rating })}
                />
                <div className="flex items-center text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-amber-400' : 'text-slate-300 fill-slate-300'}`} />
                  ))}
                </div>
                <span className="text-sm font-medium text-slate-600 ml-1">{rating}.0 & up</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
