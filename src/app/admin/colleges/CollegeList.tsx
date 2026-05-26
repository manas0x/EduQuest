"use client";

import { useState } from "react";
import { GraduationCap, MoreVertical, Search, Plus, Star, X, Edit, Trash2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface College {
  id: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  rating: number;
  image: string | null;
  nirfRank: number | null;
  fees: number;
  description: string | null;
  establishedYear: number | null;
  placementRate: number | null;
  avgPackage: number | null;
}

export default function CollegeList({ initialColleges }: { initialColleges: College[] }) {
  const [colleges, setColleges] = useState(initialColleges);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCollege, setEditingCollege] = useState<College | null>(null);
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState<Partial<College>>({
    name: "",
    slug: "",
    city: "",
    state: "",
    fees: 0,
    description: "",
    image: "",
    rating: 0,
    nirfRank: null,
    establishedYear: null,
    placementRate: null,
    avgPackage: null,
  });

  const handleEdit = (college: College) => {
    setEditingCollege(college);
    setFormData(college);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingCollege(null);
    setFormData({
      name: "",
      slug: "",
      city: "",
      state: "",
      fees: 0,
      description: "",
      image: "",
      rating: 0,
      nirfRank: null,
      establishedYear: null,
      placementRate: null,
      avgPackage: null,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this college? This will also delete all associated courses and reviews.")) return;
    
    try {
      const res = await fetch(`/api/admin/colleges/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setColleges(colleges.filter(c => c.id !== id));
        router.refresh();
      } else {
        alert("Failed to delete college");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const url = editingCollege ? `/api/admin/colleges/${editingCollege.id}` : "/api/admin/colleges";
      const method = editingCollege ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        if (editingCollege) {
          setColleges(colleges.map(c => c.id === editingCollege.id ? data.college : c));
        } else {
          setColleges([data.college, ...colleges]);
        }
        setIsModalOpen(false);
        router.refresh();
      } else {
        const error = await res.json();
        alert(error.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Submit error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredColleges = colleges.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-indigo-600" /> College Management
          </h1>
          <p className="text-slate-500 mt-1">Manage institutional data and verify profiles.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search colleges..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <button 
            onClick={handleAdd}
            className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> Add College
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Institution</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Location</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Rating / Rank</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredColleges.map((college) => (
                <tr key={college.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 p-1 flex items-center justify-center overflow-hidden shrink-0">
                        {college.image ? (
                           <img src={college.image} alt={college.name} className="max-w-full max-h-full object-contain" />
                        ) : (
                           <GraduationCap className="w-6 h-6 text-slate-300" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <Link href={`/university/${college.slug}`} className="font-bold text-slate-900 text-sm hover:text-primary transition-colors line-clamp-1">{college.name}</Link>
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">{college.slug}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-700">{college.city}</span>
                      <span className="text-xs text-slate-500">{college.state}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-bold text-slate-700">{college.rating}</span>
                      </div>
                      {college.nirfRank && (
                        <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-100 w-max">
                          NIRF #{college.nirfRank}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(college)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(college.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">{editingCollege ? 'Edit College' : 'Add New College'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-700">College Name</label>
                  <input 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                    placeholder="e.g. IIT Delhi"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-700">Slug (URL)</label>
                  <input 
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                    placeholder="e.g. iit-delhi"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-700">City</label>
                  <input 
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-700">State</label>
                  <input 
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({...formData, state: e.target.value})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-700">Annual Fees (INR)</label>
                  <input 
                    type="number"
                    required
                    value={formData.fees}
                    onChange={(e) => setFormData({...formData, fees: parseInt(e.target.value)})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-700">NIRF Rank</label>
                  <input 
                    type="number"
                    value={formData.nirfRank || ""}
                    onChange={(e) => setFormData({...formData, nirfRank: e.target.value ? parseInt(e.target.value) : null})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700">Image URL</label>
                  <input 
                    type="url"
                    value={formData.image || ""}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700">Description</label>
                  <textarea 
                    rows={4}
                    value={formData.description || ""}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary resize-none"
                  />
                </div>
              </div>
              
              <div className="flex gap-4 mt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : editingCollege ? 'Update College' : 'Create College'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
