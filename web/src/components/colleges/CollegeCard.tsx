import Link from 'next/link';
import { MapPin, Star, ChevronRight } from 'lucide-react';

interface CollegeCardProps {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  imageUrl: string;
  tags: string[];
}

export function CollegeCard({ id, name, location, fees, rating, imageUrl, tags }: CollegeCardProps) {
  return (
    <article className="group relative flex flex-col bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-hover hover:-translate-y-1 transition-all duration-300 h-full">
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        <img
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={imageUrl}
        />
        <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-medium text-slate-900 shadow-sm">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {rating}
        </div>
      </div>
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <div className="flex gap-2 mb-4 flex-wrap">
          {tags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold tracking-wide uppercase">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-snug">{name}</h3>
        <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
          <MapPin className="w-4 h-4" /> {location}
        </div>
        <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-end">
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Tuition</p>
            <p className="text-lg font-bold text-slate-900">₹{fees.toLocaleString()} <span className="text-sm font-normal text-slate-500">/ yr</span></p>
          </div>
          <Link href={`/university/${id}`} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
