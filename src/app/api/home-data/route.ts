import { NextResponse } from 'next/server';
import axios from 'axios';

const FALLBACK_BGS = [
  "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop", // Library/Gate
  "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop", // Campus Walkway
  "https://images.unsplash.com/photo-1622397333309-3056849bc70b?q=80&w=2000&auto=format&fit=crop", // Modern Building
  "https://images.unsplash.com/photo-1607237138185-eedd996c5c0c?q=80&w=2000&auto=format&fit=crop", // University Lawn
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"  // Graduation Hall
];

export async function GET() {
  try {
    // 1. Fetch Top Ranked (NIRF)
    let topRankedColleges: any[] = [];
    try {
      const response = await axios.get('https://backend.college360.co.in/api/college360/v1/client/top-universities?type=country&value=660c2da578111b151bddbbbb');
      const apiData = response.data?.data || [];
      
      topRankedColleges = await Promise.all(apiData.slice(0, 3).map(async (item: any, index: number) => {
        const c = item.college;
        
        let nirfRank = null;
        if (c.type && Array.isArray(c.type)) {
          const nirfType = c.type.find((t: any) => t.type.includes('NIRF Rank'));
          if (nirfType) {
            const match = nirfType.type.match(/\d+/);
            if (match) nirfRank = parseInt(match[0]);
          }
        }
        
        let rating = 4.5;
        if (c.averageRating) {
          const rawRating = parseFloat(c.averageRating);
          rating = rawRating > 5 ? rawRating / 2 : rawRating;
        }

        let collegeName = c.name;
        let city = c.address?.city?.city || "India";
        if (c.name && c.name.includes(',')) {
          const parts = c.name.split(',');
          collegeName = parts[0].trim();
        }

        let realBg = FALLBACK_BGS[index % FALLBACK_BGS.length];
        try {
           const detailRes = await axios.get(`https://backend.college360.co.in/api/college360/v1/client/find-college-by-url?url=${c.url}&seriesId=${c.seriesId}`);
           if (detailRes.data?.data?.info?.backgroundImg) {
             const bgInfo = detailRes.data.data.info.backgroundImg;
             realBg = bgInfo.startsWith('http') ? bgInfo : `https://dfhe5ze0n4pxu.cloudfront.net/${bgInfo}`;
           }
        } catch(e) {
          console.error("Failed to fetch detail in api/home-data (top):", e);
        }

        return {
          id: `${c.url}---${c.seriesId}`,
          slug: `${c.url}---${c.seriesId}`,
          name: collegeName,
          image: realBg,
          logo: c.logo ? (c.logo.startsWith('http') ? c.logo : `https://dfhe5ze0n4pxu.cloudfront.net/${c.logo}`) : '',
          city: city,
          state: c.address?.state?.state || "India",
          rating: Number(rating.toFixed(1)),
          nirfRank: nirfRank,
          avgPackage: c.collegePlacement?.[0]?.average || "N/A"
        };
      }));
    } catch (e) {
      console.error("Failed to fetch top ranked in api/home-data:", e);
    }

    // 2. Fetch Trending
    let trendingColleges: any[] = [];
    try {
      const response = await axios.get('https://backend.college360.co.in/api/college360/v1/client/trending-college-by-course-type/?courseType=660c307178111b151bddbd21');
      const apiData = response.data?.data || [];
      
      trendingColleges = await Promise.all(apiData.slice(0, 3).map(async (item: any, index: number) => {
        const c = item.college;
        
        let nirfRank = null;
        if (c.type && Array.isArray(c.type)) {
          const nirfType = c.type.find((t: any) => t.type.includes('NIRF Rank'));
          if (nirfType) {
            const match = nirfType.type.match(/\d+/);
            if (match) nirfRank = parseInt(match[0]);
          }
        }
        
        let rating = 4.5;
        if (c.averageRating) {
          const rawRating = parseFloat(c.averageRating);
          rating = rawRating > 5 ? rawRating / 2 : rawRating;
        }

        let collegeName = c.name;
        let city = c.address?.city?.city || "India";
        if (c.name && c.name.includes(',')) {
          const parts = c.name.split(',');
          collegeName = parts[0].trim();
        }

        let realBg = FALLBACK_BGS[(index + 2) % FALLBACK_BGS.length];
        try {
           const detailRes = await axios.get(`https://backend.college360.co.in/api/college360/v1/client/find-college-by-url?url=${c.url}&seriesId=${c.seriesId}`);
           if (detailRes.data?.data?.info?.backgroundImg) {
             const bgInfo = detailRes.data.data.info.backgroundImg;
             realBg = bgInfo.startsWith('http') ? bgInfo : `https://dfhe5ze0n4pxu.cloudfront.net/${bgInfo}`;
           }
        } catch(e) {
          console.error("Failed to fetch detail in api/home-data (trending):", e);
        }

        return {
          id: `${c.url}---${c.seriesId}`,
          slug: `${c.url}---${c.seriesId}`,
          name: collegeName,
          image: realBg,
          logo: c.logo ? (c.logo.startsWith('http') ? c.logo : `https://dfhe5ze0n4pxu.cloudfront.net/${c.logo}`) : '',
          city: city,
          state: c.address?.state?.state || "India",
          rating: Number(rating.toFixed(1)),
          nirfRank: nirfRank,
          avgPackage: c.collegePlacement?.[0]?.average || "N/A"
        };
      }));
    } catch (e) {
      console.error("Failed to fetch trending in api/home-data:", e);
    }

    // 3. Fetch Course Counts
    let courseCategories: any[] = [];
    try {
      const payload = {
        courseTypes: ["B.Tech","M.Tech","BAMS","B.Pharma","MBA","BBA","BCA","MCA","BA LLB","BHM","B.Com","BA","BHMS","B.Sc Nursing","B.Sc Agriculture","Paramedical","MBBS","LLB","B.Des","MA in Journalism","MA","M.Com","B.Ed","M.Ed","M.Pharma","LLM","B.Sc","M.Sc","ANM","GNM","DMLT"]
      };
      const response = await axios.post('https://backend.college360.co.in/api/college360/v2/client/course-type/college-counts', payload);
      const apiData = response.data?.data || [];
      const sortedData = apiData.sort((a: any, b: any) => b.collegeCount - a.collegeCount);
      
      courseCategories = sortedData.slice(0, 6).map((item: any) => ({
        id: item.sortForm,
        name: item.course,
        count: item.collegeCount,
        logo: item.collegeLogos && item.collegeLogos.length > 0 
          ? `https://dfhe5ze0n4pxu.cloudfront.net/${item.collegeLogos[0]}` 
          : 'https://dfhe5ze0n4pxu.cloudfront.net/College/Logos/Logo-1712826227795.jpeg'
      }));
    } catch (e) {
      console.error("Failed to fetch course counts in api/home-data:", e);
    }

    return NextResponse.json({
      topRankedColleges,
      trendingColleges,
      courseCategories
    });
  } catch (error) {
    console.error("Home data fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch home page data" }, { status: 500 });
  }
}
