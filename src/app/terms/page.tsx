import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6 max-w-3xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          Legal
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
          Terms of Service
        </h1>
        <p className="text-slate-500 mb-12">Last updated: May 26, 2026</p>
        
        <div className="prose prose-slate prose-lg max-w-none text-slate-600">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using EduQuest, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
          
          <h2>2. Description of Service</h2>
          <p>
            EduQuest provides users with access to a rich collection of resources regarding college discovery, including educational data, comparison tools, and related content. You understand and agree that the service may include advertisements and that these are necessary for EduQuest to provide the service.
          </p>

          <h2>3. User Account, Password, and Security</h2>
          <p>
            You are responsible for maintaining the confidentiality of your password and account, and are fully responsible for all activities that occur under your password or account.
          </p>

          <h2>4. Modifications to Service</h2>
          <p>
            EduQuest reserves the right at any time and from time to time to modify or discontinue, temporarily or permanently, the Service (or any part thereof) with or without notice.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
