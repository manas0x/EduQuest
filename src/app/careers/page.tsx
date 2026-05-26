import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function CareersPage() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6 max-w-4xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          Careers
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
          Build the Future of Education
        </h1>
        <div className="prose prose-slate prose-lg max-w-none text-slate-600">
          <p className="text-xl leading-relaxed text-slate-500 mb-8">
            We are a fast-growing team of engineers, designers, and educators working to democratize access to higher education in India. Join us in our mission.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Open Positions</h2>
          
          <div className="space-y-4">
            {[
              { role: "Senior Frontend Engineer", dept: "Engineering", loc: "Bengaluru / Remote" },
              { role: "Product Designer", dept: "Design", loc: "Bengaluru / Remote" },
              { role: "University Relations Manager", dept: "Partnerships", loc: "Delhi NCR" }
            ].map((job, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-200 hover:shadow-md transition-all">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{job.role}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                    <span>{job.dept}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span>{job.loc}</span>
                  </div>
                </div>
                <button className="text-indigo-600 font-medium hover:text-indigo-700 whitespace-nowrap">
                  View Details &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
