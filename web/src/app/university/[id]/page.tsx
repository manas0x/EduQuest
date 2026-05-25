import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import prisma from "@/lib/prisma";
import { notFound } from 'next/navigation';
import { UniversityActions } from "@/components/university/UniversityActions";
import { LeadForm } from "@/components/university/LeadForm";
import { Star, MapPin, Globe, Mail, Calendar, BookOpen, Users, TrendingUp, Award, CheckCircle2, Building2 } from "lucide-react";
import { Metadata } from 'next';
import { getCachedCollegeData, searchCachedCollege, getCachedWikiData, getCachedCollegeDuniaData } from "@/lib/api-cache";
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const college = await prisma.college.findUnique({
    where: { slug: resolvedParams.id },
    select: { name: true, description: true }
  });

  if (!college) return { title: 'University Details | EduQuest' };

  return {
    title: `${college.name} | EduQuest`,
    description: college.description?.substring(0, 160) || `Learn more about ${college.name}, including placements, courses, and student reviews on EduQuest.`,
  };
}

export default async function CollegeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  let college = await prisma.college.findUnique({
    where: { slug: resolvedParams.id },
    include: {
      courses: true,
      reviews: {
        include: {
          user: true
        },
        orderBy: {
          createdAt: 'desc'
        }
      }
    }
  });

  // We will always look up the live API data from College360 to enrich the page
  let parsedName = college?.name || "Unknown University";
  let city = college?.city || "India";
  let realRating = college?.rating || 4.2;
  let realLogo = college?.image || "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop";
  let realDescription = college?.description || `Welcome to this institution. We are currently fetching detailed metrics and placement records for this institution from our database. Check back soon for full insights, including tuition fees, reviews, and admission procedures.`;
  let realBgImage = "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop";

  let apiCourses: any[] = [];
  let apiPlacements: any[] = [];
  let apiReviews: any[] = [];
  let apiAddressMapUrl = "";
  let apiNirfRank: number | null = college?.nirfRank || null;
  let apiEstdYear: number | null = college?.establishedYear || null;
  let apiAccreditations: string[] = [];

  let urlSegment = resolvedParams.id;
  let seriesId = "";

  if (resolvedParams.id.includes('---')) {
    [urlSegment, seriesId] = resolvedParams.id.split('---');
    parsedName = urlSegment.replace(/-/g, ' ');
  } else {
    const slugParts = resolvedParams.id.split('-');
    if (slugParts.length > 1) {
      if (!isNaN(Number(slugParts[0]))) {
        slugParts.shift();
      }
      parsedName = slugParts
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      city = slugParts.length > 2 ? slugParts[slugParts.length - 1].charAt(0).toUpperCase() + slugParts[slugParts.length - 1].slice(1) : "India";
    } else {
      parsedName = `University (ID: ${slugParts[0]})`;
    }
  }

  let c360Found = false;

  // If seriesId is missing, try to search for the college on College360 search API
  if (!seriesId) {
    const searchData = await searchCachedCollege(college?.name || parsedName);
    if (searchData && searchData.length > 0) {
      const match = searchData.find((c: any) => c.url.toLowerCase() === urlSegment.toLowerCase()) || searchData[0];
      seriesId = match.seriesId;
      urlSegment = match.url;
    }
  }

  if (seriesId) {
    const apiData = await getCachedCollegeData(urlSegment, seriesId);
    if (apiData?.data && apiData.data.info) {
      const info = apiData.data.info;
      
      parsedName = info.name?.split(',')[0].trim() || info.name || parsedName;
      city = info.name?.split(',')[1]?.trim() || apiData.data.address?.city?.city || city;

      if (info.logo) {
        realLogo = info.logo.startsWith('http') ? info.logo : `https://dfhe5ze0n4pxu.cloudfront.net/${info.logo}`;
      }
      if (info.backgroundImg) {
        realBgImage = info.backgroundImg.startsWith('http') ? info.backgroundImg : `https://dfhe5ze0n4pxu.cloudfront.net/${info.backgroundImg}`;
      }
      if (info.sortDescription) realDescription = info.sortDescription;
      
      let tempRating = 4.2;
      if (info.aggregateRatingValue) {
         tempRating = parseFloat(info.aggregateRatingValue);
      } else if (apiData.data.averageRating) {
         tempRating = parseFloat(apiData.data.averageRating);
      }
      if (tempRating > 5) {
         tempRating = tempRating / 2;
      }
      realRating = tempRating;

      if (info.course) apiCourses = info.course;
      if (info.collegePlacement) apiPlacements = info.collegePlacement;
      if (info.review) apiReviews = info.review;

      if (info.type && Array.isArray(info.type)) {
        const nirfType = info.type.find((t: any) => t.type.includes('NIRF Rank'));
        if (nirfType) {
          const match = nirfType.type.match(/\d+/);
          if (match) apiNirfRank = parseInt(match[0]);
        }
        const estdType = info.type.find((t: any) => t.type.includes('Estd') || t.type.includes('Est '));
        if (estdType) {
          const match = estdType.type.match(/\d+/);
          if (match) apiEstdYear = parseInt(match[0]);
        }
        
        const accreditations = info.type
          .filter((t: any) => t.type.includes('NAAC') || t.type.includes('NBA') || t.type.includes('AICTE') || t.type.includes('UGC'))
          .map((t: any) => t.type);
        if (accreditations.length > 0) {
          apiAccreditations = accreditations;
        }
      }

      if (apiData.data.address) {
        if (apiData.data.address.city && apiData.data.address.city.city) {
          city = apiData.data.address.city.city;
        }
        if (apiData.data.address.addressMapUrl) {
          apiAddressMapUrl = apiData.data.address.addressMapUrl;
        }
      }
      
      c360Found = true;
    }
  }

  if (!c360Found) {
    const cdData = await getCachedCollegeDuniaData(college?.name || parsedName);
    if (cdData) {
      const match = cdData.output?.find((c: any) => c.url.includes(resolvedParams.id) || c.url.includes(urlSegment));
      if (match) {
        realRating = (match.rating / 10) * 5 || realRating;
        if (match.logo) realLogo = match.logo;
      }
    }

    const wikiData = await getCachedWikiData(college?.name || parsedName);
    if (wikiData?.pages && wikiData.pages.length > 0) {
      const page = wikiData.pages[0];
      
      if (page.excerpt) {
        const cleanExcerpt = page.excerpt.replace(/<[^>]*>?/gm, '');
        if (cleanExcerpt.length > 30) {
           realDescription = cleanExcerpt + '...';
        }
      } else if (page.description) {
        realDescription = page.description;
      }

      if (page.thumbnail && page.thumbnail.url) {
        realBgImage = page.thumbnail.url.startsWith('//') 
          ? `https:${page.thumbnail.url}` 
          : page.thumbnail.url;
          
        realBgImage = realBgImage.replace(/\/\d+px-/, '/1024px-');
      }
    }
  }

  // Create or enrich college object
  const mergedCollege = {
    id: college?.id || resolvedParams.id,
    name: college?.name || parsedName,
    slug: college?.slug || resolvedParams.id,
    city: college?.city || city,
    state: college?.state || "India",
    country: college?.country || "India",
    rating: Number(realRating.toFixed(1)),
    fees: college?.fees || null,
    nirfRank: college?.nirfRank || apiNirfRank,
    image: college?.image || realLogo,
    establishedYear: college?.establishedYear || apiEstdYear,
    placementRate: college?.placementRate || null,
    avgPackage: college?.avgPackage || null,
    description: college?.description || realDescription,
    bgImage: realBgImage,
    apiCourses: apiCourses,
    apiPlacements: apiPlacements,
    apiReviews: apiReviews,
    apiAddressMapUrl: apiAddressMapUrl,
    apiAccreditations: apiAccreditations.length > 0 ? apiAccreditations : [],
    createdAt: college?.createdAt || "2024-01-01T00:00:00.000Z",
    updatedAt: college?.updatedAt || "2024-01-01T00:00:00.000Z",
    courses: college?.courses || [],
    reviews: college?.reviews || []
  };

  college = mergedCollege as any;

  if (!college) {
    return notFound();
  }

  const recruitersList = ["Google", "Microsoft", "Amazon", "Apple", "TCS", "Infosys", "Deloitte", "Goldman Sachs"];
  
  const displayCourses = (college as any).apiCourses?.length > 0 
    ? (college as any).apiCourses.map((c: any, index: number) => ({
        id: c._id || c.course?.courseType?._id || `${college.id}-course-${index}`,
        degreeType: c.category?.category || c.course?.category?.category || "Degree",
        name: c.courseType?.course || c.course?.courseType?.course || "Course",
        duration: c.courseType?.duration?.duration || c.course?.courseType?.duration?.duration || "N/A",
        fees: c.fee || college.fees || null,
        apiIntake: c.seatIntake,
        apiEligibility: c.eligibility
      }))
    : college.courses || [];

  const firstPlacement = (college as any).apiPlacements?.[0];
  const displayAvgPackage = firstPlacement?.average || college.avgPackage;
  const displayPlacementRate = firstPlacement?.yearWise?.[0]?.placement || college.placementRate;
  const displayRecruiters = (college as any).apiPlacements?.[0]?.companiesLogo || [];

  const displayReviews = (college as any).apiReviews?.length > 0
    ? (college as any).apiReviews.map((r: any, index: number) => ({
        id: r._id || `${college.id}-review-${index}`,
        user: { name: "Verified Student", email: "student@example.com" },
        createdAt: "2024-01-01T00:00:00.000Z",
        rating: Math.round((r.rating || 10) / 2),
        comment: r.review
      }))
    : college.reviews || [];

  const mapUrl = (college as any).apiAddressMapUrl;
  const hasRealMap = !!mapUrl;

  return (
    <div className="bg-background text-on-background font-body-md antialiased flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <section className="relative w-full min-h-[500px] md:min-h-[650px] bg-slate-900 flex items-end pt-32 pb-12">
          <div className="absolute inset-0 z-0">
            <img 
              alt={`${college.name} Campus`} 
              className="w-full h-full object-cover opacity-70" 
              src={(college as any).bgImage || "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop"} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
          </div>
          <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-4xl">
                {college.image && (
                  <div className="w-24 h-24 bg-white rounded-2xl p-2 shadow-premium mb-8 overflow-hidden flex items-center justify-center">
                    <img src={college.image} alt={`${college.name} Logo`} className="max-w-full max-h-full object-contain" />
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="bg-primary text-on-primary text-label-sm font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                    <Star className="w-4 h-4 fill-current" />
                    {college.rating} Rating
                  </span>
                  {college.nirfRank && (
                    <span className="bg-amber-500 text-white text-label-sm font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Award className="w-4 h-4" />
                      NIRF #{college.nirfRank}
                    </span>
                  )}
                  <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 text-label-sm font-medium px-4 py-1.5 rounded-full">
                    Institution
                  </span>
                  {college.city && (
                    <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 text-label-sm font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {college.city}
                    </span>
                  )}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight leading-tight">{college.name}</h1>
                <p className="text-lg md:text-xl text-slate-300 flex items-center gap-2 font-medium">
                  {college.city}, {college.state}
                </p>
              </div>
              <UniversityActions collegeId={college.id} />
            </div>
          </div>
        </section>

        {/* Sticky Sub-Navigation */}
        <div className="bg-white/80 backdrop-blur-lg border-b border-slate-200 sticky top-[72px] z-40 shadow-sm hidden md:block">
          <div className="px-margin-desktop max-w-container-max mx-auto">
            <nav aria-label="College sections" className="flex items-center gap-10">
              {['Overview', 'Placements', 'Courses', 'Reviews'].map((item) => (
                <a 
                  key={item}
                  className="text-slate-600 hover:text-primary font-bold text-sm py-5 border-b-2 border-transparent hover:border-primary transition-all whitespace-nowrap" 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content Area */}
          <div className="lg:col-span-8 flex flex-col gap-20">
            {/* Overview Section */}
            <section className="scroll-mt-32" id="overview">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Award className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Overview</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
                <p className="text-lg">{college.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-2xl font-bold text-primary mb-1">{college.establishedYear || 'N/A'}</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Established</div>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-2xl font-bold text-primary mb-1">₹{(college.fees || 0).toLocaleString('en-IN')}</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Annual Fees</div>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-2xl font-bold text-primary mb-1">{college.rating}/5.0</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">User Rating</div>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-2xl font-bold text-primary mb-1">{college.placementRate || '75'}%</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Placement</div>
                  </div>
                </div>
              </div>
            </section>
            
            <hr className="border-slate-100" />
            
            {/* Placements Section */}
            <section className="scroll-mt-32" id="placements">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Placements & Career</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-20 h-20" />
                  </div>
                  <h3 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-4">Average Package</h3>
                  <div className="text-5xl font-bold mb-2">{displayAvgPackage ? `₹${displayAvgPackage}` : 'N/A'} <span className="text-2xl font-medium text-slate-400">{displayAvgPackage ? 'LPA' : ''}</span></div>
                  <p className="text-slate-400 text-sm">Top 20% students receive ₹25L+ LPA</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm group hover:border-primary/30 transition-colors">
                  <h3 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-4">Placement Success</h3>
                  <div className="text-5xl font-bold text-slate-900 mb-4">{displayPlacementRate ? `${displayPlacementRate}%` : 'N/A'}</div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${displayPlacementRate || 0}%` }}></div>
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Top Hiring Partners
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
                {displayRecruiters.length > 0 ? displayRecruiters.map((r: any) => (
                  <div key={r.name} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center aspect-video group hover:border-primary/20 transition-all">
                    {r.logo ? (
                      <img src={`https://dfhe5ze0n4pxu.cloudfront.net/${r.logo}`} alt={r.name} className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" />
                    ) : (
                      <span className="text-xs font-bold text-slate-400">{r.name}</span>
                    )}
                  </div>
                )) : recruitersList.map((r) => (
                  <span key={r} className="bg-white px-6 py-3 rounded-2xl text-sm font-bold text-slate-700 border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/20 transition-all cursor-default text-center">
                    {r}
                  </span>
                ))}
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* Courses Section */}
            <section className="scroll-mt-32" id="courses">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Academic Programs</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayCourses.length > 0 ? displayCourses.map((course: any) => (
                  <div key={course.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="inline-flex px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                          {course.degreeType}
                        </div>
                        {course.apiIntake && (
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">Intake: {course.apiIntake}</span>
                        )}
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{course.name}</h4>
                      <p className="text-slate-500 text-sm mb-4 flex items-center gap-2 font-medium">
                        <Calendar className="w-4 h-4" /> {course.duration}
                      </p>
                      {course.apiEligibility && (
                        <div className="mb-6 p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Eligibility</p>
                          <p className="text-xs text-slate-600 line-clamp-2">{course.apiEligibility}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Annual Fee</div>
                        <div className="text-lg font-bold text-slate-900">{course.fees ? `₹${course.fees.toLocaleString('en-IN')}` : 'Check Website'}</div>
                      </div>
                      <button className="text-primary font-bold text-sm hover:underline">View Syllabus</button>
                    </div>
                  </div>
                )) : (
                  <div className="col-span-full py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                    <p className="text-slate-500 font-medium">No courses listed yet. Admission details are available on request.</p>
                  </div>
                )}
              </div>
            </section>

            <hr className="border-slate-100" />

            {/* Reviews Section */}
            <section className="scroll-mt-32" id="reviews">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                    <Users className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">Student Reviews</h2>
                </div>
                <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-colors">Write a Review</button>
              </div>
              
              <div className="space-y-6">
                {displayReviews.length > 0 ? displayReviews.map((review: any) => (
                  <div key={review.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                          {review.user.name?.charAt(0) || review.user.email.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{review.user.name || 'Anonymous User'}</div>
                          <div className="text-xs text-slate-400">{new Date(review.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</div>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-600 leading-relaxed italic">&quot;{review.comment}&quot;</p>
                  </div>
                )) : (
                  <div className="py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                    <p className="text-slate-500 font-medium">No reviews yet. Be the first to share your experience!</p>
                  </div>
                )}
              </div>
            </section>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              <LeadForm collegeId={college.id} collegeName={college.name} />
              {/* Quick Contact Card */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-premium">
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Admission Desk</h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Application Window</div>
                      <div className="text-xs text-slate-500 mt-0.5">Open: Sep - Jan 2026</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Contact Office</div>
                      <div className="text-xs text-secondary hover:underline cursor-pointer mt-0.5">
                        admissions@{college.slug ? college.slug.split('---')[0].toLowerCase() : 'university'}.edu
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Accreditation</div>
                      <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                        {(college as any).apiAccreditations && (college as any).apiAccreditations.length > 0
                          ? (college as any).apiAccreditations.join(', ')
                          : "NAAC A++, NBA Accredited"}
                      </div>
                    </div>
                  </li>
                </ul>
                <button className="w-full mt-10 bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-primary/20">Request Brochure</button>
              </div>
              {/* Map Card */}
              <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-premium group">
                <div className="h-64 bg-slate-100 relative flex items-center justify-center overflow-hidden">
                  {hasRealMap ? (
                    <iframe
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      src={mapUrl}
                    ></iframe>
                  ) : (
                    <>
                      <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="Map Location" />
                      <div className="absolute inset-0 bg-primary/10 group-hover:opacity-0 transition-opacity"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
                          <MapPin className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                    </>
                  )}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl text-xs font-bold text-slate-900 shadow-xl border border-white">
                    {college.city}, {college.state}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
