import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Award, Building2, MapPin, TrendingUp, Search } from "lucide-react";
import Link from "next/link";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Top 100 NIRF Engineering Colleges in India 2025 | EduQuest',
  description: 'Discover the top 100 engineering colleges in India based on the official NIRF 2025 rankings. Compare fees, placements, and ratings.',
};

export default function NirfRankingsPage() {
  // Mocking top 10 for demonstration since full 100 is quite large.
  // In a real scenario, this would be fetched from a database.
  const topColleges = [
    { rank: 1, name: "Indian Institute of Technology Madras (IITM)", location: "Chennai, Tamil Nadu", score: 89.79, type: "Government", slug: "IIT-Madras-Indian-Institute-of-Technology-IITM-Chennai---4052", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716289702623.png" },
    { rank: 2, name: "Indian Institute of Technology Delhi (IITD)", location: "New Delhi, Delhi", score: 87.09, type: "Government", slug: "IIT-Delhi-Indian-Institute-of-Technology-IITD-New-Delhi---4051", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716288253071.png" },
    { rank: 3, name: "Indian Institute of Technology Bombay (IITB)", location: "Mumbai, Maharashtra", score: 85.16, type: "Government", slug: "IIT-Bombay-Indian-Institute-of-Technology-IITB-Mumbai---4053", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716286589750.png" },
    { rank: 4, name: "Indian Institute of Technology Kanpur (IITK)", location: "Kanpur, Uttar Pradesh", score: 82.56, type: "Government", slug: "IIT-Kanpur-Indian-Institute-of-Technology-IITK-Kanpur---4049", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716289450860.png" },
    { rank: 5, name: "Indian Institute of Technology Roorkee (IITR)", location: "Roorkee, Uttarakhand", score: 80.48, type: "Government", slug: "IIT-Roorkee-Indian-Institute-of-Technology-IITR-Roorkee---4048", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716288691220.png" },
    { rank: 6, name: "Indian Institute of Technology Kharagpur (IITKGP)", location: "Kharagpur, West Bengal", score: 78.89, type: "Government", slug: "IIT-Kharagpur-Indian-Institute-of-Technology---4050", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716293201248.png" },
    { rank: 7, name: "Indian Institute of Technology Guwahati (IITG)", location: "Guwahati, Assam", score: 72.98, type: "Government", slug: "IIT-Guwahati-Indian-Institute-of-Technology---4047", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716287341641.png" },
    { rank: 8, name: "Indian Institute of Technology Hyderabad (IITH)", location: "Hyderabad, Telangana", score: 71.92, type: "Government", slug: "IIT-Hyderabad-Indian-Institute-of-Technology---4046", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716287876576.png" },
    { rank: 9, name: "National Institute of Technology Tiruchirappalli", location: "Tiruchirappalli, Tamil Nadu", score: 69.71, type: "Government", slug: "NIT-Trichy-National-Institute-of-Technology---4045", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1716292940512.jpg" },
    { rank: 10, name: "Jadavpur University", location: "Kolkata, West Bengal", score: 67.04, type: "Government", slug: "Jadavpur-University-Kolkata---3515", logo: "https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1717000947860.jpg" },
  ];

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow w-full max-w-[1400px] mx-auto px-6 md:px-12 py-24 pt-32">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-sm font-bold uppercase tracking-wider mb-6 shadow-sm flex items-center justify-center gap-2 mx-auto w-fit">
            <Award className="w-4 h-4" /> Official 2025 Rankings
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Top 100 NIRF Engineering Colleges in India
          </h1>
          <p className="text-xl text-slate-500">
            The National Institutional Ranking Framework (NIRF) ranks the premier engineering institutions across India based on teaching, research, and professional practices.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-premium overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50/50">
            <h2 className="text-xl font-bold text-slate-900">Engineering Category</h2>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search colleges in Top 100..." 
                className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <th className="p-6 w-24 text-center">Rank</th>
                  <th className="p-6">Institution</th>
                  <th className="p-6 w-48 text-center">NIRF Score</th>
                  <th className="p-6 w-32 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {topColleges.map((college, index) => (
                  <tr key={college.rank} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="p-6">
                      <div className="flex justify-center items-center">
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${index < 3 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                          #{college.rank}
                        </span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center overflow-hidden shrink-0">
                          {college.logo ? (
                            <img src={college.logo} alt={college.name} className="w-full h-full object-contain p-1" />
                          ) : (
                            <span className="text-xl font-bold text-slate-300">{college.name.charAt(0)}</span>
                          )}
                        </div>
                        <div>
                          <Link href={`/university/${college.slug}`} className="font-bold text-slate-900 text-lg hover:text-primary transition-colors line-clamp-1">
                            {college.name}
                          </Link>
                          <div className="flex items-center gap-3 text-sm text-slate-500 mt-1 font-medium">
                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {college.location}</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                            <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> {college.type}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-sm">
                        {college.score.toFixed(2)}
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <Link 
                        href={`/university/${college.slug}`}
                        className="inline-block px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors shadow-md hover:shadow-lg opacity-0 group-hover:opacity-100 focus:opacity-100"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-8 border-t border-slate-100 bg-slate-50/50 text-center">
             <button className="px-8 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
               Load More Institutions
             </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
