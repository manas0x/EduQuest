'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axios from 'axios';
import { Loader2, Send, CheckCircle2 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  email: z.string().email("Invalid email address").optional(),
  phone: z.string().optional(),
  intendedMajor: z.string().min(2, "Please specify your intended major"),
  message: z.string().optional(),
});

type LeadFormData = z.infer<typeof leadSchema>;

interface LeadFormProps {
  collegeId: string;
  collegeName: string;
  onSuccess?: () => void;
}

export function LeadForm({ collegeId, collegeName, onSuccess }: LeadFormProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema)
  });

  useEffect(() => {
    if (session?.user) {
      setValue('name', session.user.name || '');
      setValue('email', session.user.email || '');
    }
  }, [session, setValue]);

  const onSubmit = async (data: LeadFormData) => {
    if (status === 'unauthenticated') {
      alert("Please log in to request information.");
      router.push('/auth/login');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        collegeId,
        name: session?.user?.name || data.name,
        email: session?.user?.email || data.email,
        phone: data.phone || "Not Provided",
        intendedMajor: data.intendedMajor,
        message: data.message
      };

      await axios.post('/api/leads', payload);
      setIsSuccess(true);
      reset();
      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
    } catch (error) {
      console.error("Failed to submit lead:", error);
      alert("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300 shadow-sm">
        <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-emerald-900 mb-2">Request Sent!</h3>
        <p className="text-emerald-700 text-sm font-medium">The admission office of {collegeName} will contact you shortly via email.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-premium">
      <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Information</h3>
      <p className="text-slate-500 mb-8 text-sm leading-relaxed">
        {session ? `Applying as ${session.user?.name}. Select your program of interest below.` : `Get detailed brochures, fee structures, and direct counseling for ${collegeName}.`}
      </p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {!session && (
          <>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Full Name</label>
              <input 
                {...register('name')}
                className={`w-full bg-slate-50 border ${errors.name ? 'border-red-300' : 'border-slate-100'} rounded-2xl py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all`}
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Email</label>
                <input 
                  {...register('email')}
                  type="email"
                  className={`w-full bg-slate-50 border ${errors.email ? 'border-red-300' : 'border-slate-100'} rounded-2xl py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Phone</label>
                <input 
                  {...register('phone')}
                  className={`w-full bg-slate-50 border ${errors.phone ? 'border-red-300' : 'border-slate-100'} rounded-2xl py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all`}
                  placeholder="+91 9876543210"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone.message}</p>}
              </div>
            </div>
          </>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Program of Interest</label>
          <select 
            {...register('intendedMajor')}
            className={`w-full bg-slate-50 border ${errors.intendedMajor ? 'border-red-300' : 'border-slate-100'} rounded-2xl py-3.5 px-5 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all appearance-none cursor-pointer`}
          >
            <option value="">Select a program...</option>
            <option value="Computer Science">Computer Science & Engineering</option>
            <option value="Business Admin">MBA / Business Administration</option>
            <option value="Mechanical">Mechanical Engineering</option>
            <option value="Medical">Medicine / Healthcare</option>
            <option value="Arts">Arts & Design</option>
            <option value="Other">Other / Undecided</option>
          </select>
          {errors.intendedMajor && <p className="text-red-500 text-xs mt-1 ml-1">{errors.intendedMajor.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting || status === 'loading'}
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group mt-8"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              {session ? 'Express Interest' : 'Login to Request Info'}
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
