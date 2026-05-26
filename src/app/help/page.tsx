import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { Book, LifeBuoy, Terminal } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6 max-w-4xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          Help Center
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
          How can we help you today?
        </h1>
        
        <div className="relative mb-12">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-slate-400">search</span>
          </div>
          <input 
            type="text" 
            placeholder="Search for articles, guides, or help topics..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 shadow-sm text-lg focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/faq" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all group">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <LifeBuoy className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Getting Started</h3>
            <p className="text-slate-500">Learn the basics of setting up your account and exploring colleges.</p>
          </Link>

          <Link href="/faq" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all group">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Book className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">College Applications</h3>
            <p className="text-slate-500">Guides on tracking and managing your applications effectively.</p>
          </Link>
          
          <Link href="/faq" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all group">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Terminal className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Troubleshooting</h3>
            <p className="text-slate-500">Solutions for common issues and technical problems.</p>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
