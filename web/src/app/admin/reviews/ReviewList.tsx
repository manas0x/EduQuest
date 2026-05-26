"use client";

import { useState } from "react";
import { Star, CheckCircle2, XCircle, MoreVertical, Search, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Review {
  id: string;
  rating: number;
  comment: string | null;
  status: string;
  createdAt: Date | string;
  user: {
    name: string | null;
    email: string;
  };
  college: {
    name: string;
    slug: string;
  };
}

export default function ReviewList({ initialReviews }: { initialReviews: Review[] }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [searchTerm, setSearchTerm] = useState("");
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const router = useRouter();

  const handleStatusUpdate = async (id: string, status: string) => {
    setIsUpdating(id);
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setReviews(reviews.map(r => r.id === id ? { ...r, status } : r));
        router.refresh();
      } else {
        alert("Failed to update review status");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("An error occurred");
    } finally {
      setIsUpdating(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this review?")) return;
    
    setIsUpdating(id);
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setReviews(reviews.filter(r => r.id !== id));
        router.refresh();
      } else {
        alert("Failed to delete review");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("An error occurred");
    } finally {
      setIsUpdating(null);
    }
  };

  const filteredReviews = reviews.filter(r => 
    r.college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (r.comment?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-amber-500" /> Review Moderation
          </h1>
          <p className="text-slate-500 mt-1">Approve, edit, or reject user-submitted college reviews.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search reviews..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Review / College</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Rating</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReviews.map((review) => (
                <tr key={review.id} className={`hover:bg-slate-50 transition-colors ${isUpdating === review.id ? 'opacity-50 pointer-events-none' : ''}`}>
                  <td className="py-4 px-6 max-w-xs">
                    <div className="flex flex-col gap-1">
                      <Link href={`/university/${review.college.slug}`} className="text-xs font-bold text-primary hover:underline line-clamp-1">
                        {review.college.name}
                      </Link>
                      <p className="text-sm text-slate-700 line-clamp-2 italic">&quot;{review.comment}&quot;</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 text-sm">{review.user.name || "Unknown"}</span>
                      <span className="text-xs text-slate-500">{review.user.email}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      review.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700' : 
                      review.status === 'REJECTED' ? 'bg-red-100 text-red-700' : 
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {review.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleStatusUpdate(review.id, 'APPROVED')}
                        className={`p-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors ${review.status === 'APPROVED' ? 'opacity-50 cursor-not-allowed' : ''}`}
                        title="Approve"
                        disabled={review.status === 'APPROVED'}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(review.id, 'REJECTED')}
                        className={`p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors ${review.status === 'REJECTED' ? 'opacity-50 cursor-not-allowed' : ''}`}
                        title="Reject"
                        disabled={review.status === 'REJECTED'}
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(review.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredReviews.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500 font-medium">No reviews found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
