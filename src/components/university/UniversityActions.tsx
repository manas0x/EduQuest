'use client';

import { useState, useEffect } from 'react';
import { Heart, GitCompare } from 'lucide-react';
import axios from 'axios';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface UniversityActionsProps {
  collegeId: string;
  initialSaved?: boolean;
}

export function UniversityActions({ collegeId, initialSaved = false }: UniversityActionsProps) {
  const { data: session } = useSession();
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [isSaving, setIsSaving] = useState(false);
  const [inCompare, setInCompare] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const compareList = JSON.parse(localStorage.getItem('compareColleges') || '[]');
      setInCompare(compareList.includes(collegeId));
    }
  }, [collegeId]);

  const handleSave = async () => {
    if (!session) {
      router.push('/auth/login');
      return;
    }



    setIsSaving(true);
    try {
      const response = await axios.post<{ saved: boolean }>('/api/save-college', { collegeId });
      setIsSaved(response.data.saved);
    } catch (error) {
      console.error("Failed to save college:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCompare = () => {
    const compareList = JSON.parse(localStorage.getItem('compareColleges') || '[]');
    if (inCompare) {
      const newList = compareList.filter((id: string) => id !== collegeId);
      localStorage.setItem('compareColleges', JSON.stringify(newList));
      setInCompare(false);
    } else {
      if (compareList.length >= 4) {
        alert("You can compare up to 4 institutions.");
        return;
      }
      localStorage.setItem('compareColleges', JSON.stringify([...compareList, collegeId]));
      setInCompare(true);
      if (confirm("Added to comparison. Would you like to view the comparison page now?")) {
        router.push('/compare');
      }
    }
  };

  const handleApply = () => {
    if (!session) {
      router.push('/auth/login');
      return;
    }
    alert("Application feature coming soon!");
  };

  return (
    <div className="flex flex-wrap gap-4">
      <button 
        onClick={handleSave}
        disabled={isSaving}
        className={`px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2 font-bold text-sm ${
          isSaved 
            ? 'bg-primary text-on-primary' 
            : 'bg-white text-slate-900 hover:bg-slate-50 border border-slate-200'
        }`}
      >
        <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
        {isSaved ? 'Saved' : 'Save'}
      </button>
      
      <button 
        onClick={handleCompare}
        className={`px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2 font-bold text-sm ${
          mounted && inCompare 
            ? 'bg-indigo-600 text-white' 
            : 'bg-white text-slate-900 hover:bg-slate-50 border border-slate-200'
        }`}
      >
        <GitCompare className="w-5 h-5" />
        {mounted && inCompare ? 'In Compare' : 'Compare'}
      </button>

      <button 
        onClick={handleApply}
        className="bg-slate-900 text-white text-sm font-bold px-8 py-3 rounded-xl hover:bg-slate-800 transition-all shadow-lg"
      >
        Apply Now
      </button>
    </div>
  );
}

