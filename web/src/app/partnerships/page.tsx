import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PartnershipsPage() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6 max-w-4xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          Partnerships
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
          Partner with EduQuest
        </h1>
        <div className="prose prose-slate prose-lg max-w-none text-slate-600">
          <p className="text-xl leading-relaxed text-slate-500 mb-8">
            Join our growing network of prestigious institutions across India. Reach millions of highly-motivated students and streamline your admissions process.
          </p>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Why Partner With Us?</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2.5"></div>
                <span><strong>Targeted Reach:</strong> Connect with students actively looking for programs you offer.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2.5"></div>
                <span><strong>Data Insights:</strong> Understand enrollment trends and student preferences.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2.5"></div>
                <span><strong>Seamless Integration:</strong> Receive verified applications directly into your CRM.</span>
              </li>
            </ul>
            <div className="mt-8">
              <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-600 transition-colors">
                Contact Our Partnerships Team
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
