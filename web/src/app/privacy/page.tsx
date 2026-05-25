import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6 max-w-3xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-8">
          Legal
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
          Privacy Policy
        </h1>
        <p className="text-slate-500 mb-12">Last updated: May 26, 2026</p>
        
        <div className="prose prose-slate prose-lg max-w-none text-slate-600">
          <h2>1. Information We Collect</h2>
          <p>
            When you use EduQuest, we collect information you provide directly to us, such as your name, email address, academic background, and college preferences. We also collect usage data to improve our platform.
          </p>
          
          <h2>2. How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services. This includes personalizing your college recommendations and communicating with you about your account.
          </p>

          <h2>3. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal data against unauthorized or unlawful processing, accidental loss, destruction, or damage.
          </p>

          <h2>4. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at privacy@eduquest.in.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
