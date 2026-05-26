"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, FileText, History, MapPin, ArrowRight, ChevronRight, CheckCircle2, User, Mail, Shield, Bell } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useState } from 'react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function SettingsPage() {
  const { data: session } = useSession();
  const [successMsg, setSuccessMsg] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("Settings saved successfully.");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col gap-10 max-w-4xl mx-auto w-full">
      <motion.header variants={fadeIn} className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h1>
        <p className="text-slate-500">Manage your account preferences and personal information.</p>
      </motion.header>

      {successMsg && (
        <motion.div variants={fadeIn} className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-sm font-medium">
          {successMsg}
        </motion.div>
      )}

      <motion.div variants={fadeIn} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-soft">
        <div className="flex border-b border-slate-200">
          <button className="px-6 py-4 text-sm font-bold text-primary border-b-2 border-primary">Profile</button>
          <button className="px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Security</button>
          <button className="px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Notifications</button>
        </div>

        <form onSubmit={handleSave} className="p-8 flex flex-col gap-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white font-bold text-3xl shadow-inner">
              {session?.user?.name?.charAt(0) || session?.user?.email?.charAt(0) || 'U'}
            </div>
            <div>
              <button type="button" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold rounded-xl transition-colors">
                Change Avatar
              </button>
              <p className="text-xs text-slate-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  defaultValue={session?.user?.name || ""}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="email" 
                  defaultValue={session?.user?.email || ""}
                  disabled
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed outline-none text-sm"
                />
              </div>
              <p className="text-xs text-slate-500">Contact support to change email.</p>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Phone Number</label>
              <input 
                type="tel" 
                placeholder="+91"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Current Education</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm">
                <option>High School / 12th</option>
                <option>Undergraduate</option>
                <option>Postgraduate</option>
                <option>Working Professional</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-4 pt-6 border-t border-slate-100">
            <button type="button" className="px-6 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-6 py-3 bg-slate-900 hover:bg-indigo-600 text-white text-sm font-bold rounded-xl shadow-sm transition-all">
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
