"use client";

import { useState } from "react";
import { UserCheck, MoreVertical, Search, Mail, Phone, Download } from "lucide-react";
import Link from "next/link";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  intendedMajor: string;
  message: string | null;
  createdAt: Date | string;
  college: {
    name: string;
    slug: string;
  };
}

export default function LeadList({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState(initialLeads);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.intendedMajor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportToCSV = () => {
    const headers = ["Name", "Email", "Phone", "College", "Major", "Message", "Date"];
    const rows = filteredLeads.map(l => [
      l.name,
      l.email,
      l.phone,
      l.college.name,
      l.intendedMajor,
      l.message?.replace(/,/g, " ") || "",
      new Date(l.createdAt).toLocaleDateString('en-GB')
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `eduquest_leads_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            <UserCheck className="w-8 h-8 text-red-600" /> Student Leads
          </h1>
          <p className="text-slate-500 mt-1">Manage and export student inquiries for admission teams.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <button 
            onClick={exportToCSV}
            className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Student Info</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Target College & Major</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Message</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Submitted</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-slate-900 text-sm">{lead.name}</span>
                      <a href={`mailto:${lead.email}`} className="text-xs text-primary hover:underline flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {lead.email}
                      </a>
                      <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Phone className="w-3 h-3" /> {lead.phone}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 max-w-xs">
                    <div className="flex flex-col gap-1">
                      <Link href={`/university/${lead.college.slug}`} className="text-sm font-bold text-slate-900 hover:text-primary transition-colors line-clamp-1">
                        {lead.college.name}
                      </Link>
                      <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100 w-max uppercase tracking-wider">
                        {lead.intendedMajor}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 max-w-xs">
                    <p className="text-xs text-slate-600 line-clamp-2 italic">
                      {lead.message ? `"${lead.message}"` : <span className="text-slate-400 not-italic">No message provided.</span>}
                    </p>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-500 font-medium">
                    {new Date(lead.createdAt).toLocaleDateString('en-GB')}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500 font-medium">No leads found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
