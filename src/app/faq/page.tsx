import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function FAQPage() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6 max-w-3xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          FAQ
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-12">
          Frequently Asked Questions
        </h1>
        
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">How do I search for colleges?</h3>
            <p className="text-slate-600">You can use our discovery engine to filter colleges by location, tuition fees, acceptance rate, and available courses. Simply navigate to the "Colleges" tab and adjust the filters to match your preferences.</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Is EduQuest free for students?</h3>
            <p className="text-slate-600">Yes, the core discovery and tracking features are completely free. We also offer a Premium tier that provides priority counseling and advanced data insights.</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">How accurate is the placement data?</h3>
            <p className="text-slate-600">We aggregate placement data directly from university NIRF reports, official placement cell disclosures, and verified alumni submissions. We update our database annually after the placement season.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
