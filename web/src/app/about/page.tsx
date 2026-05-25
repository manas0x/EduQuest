import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6 max-w-4xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          About Us
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
          Empowering India's Next Generation
        </h1>
        <div className="prose prose-slate prose-lg max-w-none text-slate-600">
          <p className="text-xl leading-relaxed text-slate-500 mb-8">
            EduQuest was founded with a single mission: to simplify the college discovery and application process for students across India. We believe that every student deserves access to the right information to make informed, data-driven decisions about their educational future.
          </p>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
            <p>
              By combining comprehensive data with an intuitive platform, we aim to bridge the gap between talented students and their dream institutions. Whether you're aiming for the IITs, top central universities, or premier private institutions, EduQuest provides the tools you need to succeed.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
