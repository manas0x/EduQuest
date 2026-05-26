import prisma from "@/lib/prisma";

export async function ensureCollegeExists(id: string) {
  // 1. Check database
  let college = await prisma.college.findFirst({
    where: {
      OR: [
        { id: id },
        { slug: id }
      ]
    }
  });

  if (college) return college;

  // 2. Not found, let's create it dynamically
  let parsedName = id.replace(/-/g, ' ');
  let city = "India";
  let realRating = 4.2;
  let realLogo = "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop";
  let realBgImage = "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop";
  let apiNirfRank: number | null = null;
  let apiEstdYear: number | null = null;
  let placementRate: number | null = null;
  let avgPackage: number | null = null;

  let urlSegment = id;
  let seriesId = "";

  if (id.includes('---')) {
    [urlSegment, seriesId] = id.split('---');
    parsedName = urlSegment.replace(/-/g, ' ');
  } else {
    const slugParts = id.split('-');
    if (slugParts.length > 1) {
      if (!isNaN(Number(slugParts[0]))) slugParts.shift();
      parsedName = slugParts.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      city = slugParts.length > 2 ? slugParts[slugParts.length - 1].charAt(0).toUpperCase() + slugParts[slugParts.length - 1].slice(1) : "India";
    } else {
      parsedName = `University (ID: ${slugParts[0]})`;
    }
  }

  if (!seriesId) {
    try {
      const searchRes = await fetch(`https://backend.college360.co.in/api/college360/v1/client/college/search/?search=${encodeURIComponent(parsedName)}`);
      const searchData = await searchRes.json();
      if (searchData && searchData.length > 0) {
        const match = searchData.find((c: any) => c.url === urlSegment) || searchData[0];
        seriesId = match.seriesId;
      }
    } catch (e) {
      console.error("Failed to fetch seriesId from search in ensureCollegeExists", e);
    }
  }

  if (seriesId) {
    try {
      const res = await fetch(`https://backend.college360.co.in/api/college360/v1/client/find-college-by-url?url=${urlSegment}&seriesId=${seriesId}`);
      const apiData = await res.json();
      if (apiData.data && apiData.data.info) {
        const info = apiData.data.info;
        if (info.name && info.name.includes(',')) {
          const parts = info.name.split(',');
          parsedName = parts[0].trim();
          city = parts[1].trim();
        } else {
          parsedName = info.name;
        }

        if (info.logo) {
          realLogo = info.logo.startsWith('http') ? info.logo : `https://dfhe5ze0n4pxu.cloudfront.net/${info.logo}`;
        }
        if (info.backgroundImg) {
          realBgImage = info.backgroundImg.startsWith('http') ? info.backgroundImg : `https://dfhe5ze0n4pxu.cloudfront.net/${info.backgroundImg}`;
        }
        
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

        if (info.type && Array.isArray(info.type)) {
          const nirfType = info.type.find((t: any) => t.type.includes('NIRF Rank'));
          if (nirfType) {
            const match = nirfType.type.match(/\d+/);
            if (match) apiNirfRank = parseInt(match[0]);
          }
          const estdType = info.type.find((t: any) => t.type.includes('Estd'));
          if (estdType) {
            const match = estdType.type.match(/\d+/);
            if (match) apiEstdYear = parseInt(match[0]);
          }
        }

        if (apiData.data.address?.city?.city) {
          city = apiData.data.address.city.city;
        }

        if (info.collegePlacement && info.collegePlacement.length > 0) {
          const p = info.collegePlacement[0];
          if (p.yearWise && p.yearWise.length > 0) placementRate = parseInt(p.yearWise[0].placement);
          if (p.average) {
            const num = parseFloat(p.average.replace(/[^\d.]/g, ''));
            if (!isNaN(num)) avgPackage = num;
          }
        }
      }
    } catch (e) {
      console.error("API Fetch Error in ensureCollegeExists", e);
    }
  }

  // Create college in database
  college = await prisma.college.create({
    data: {
      id: id,
      name: parsedName,
      slug: id,
      city: city,
      state: "India",
      country: "India",
      rating: Number(realRating.toFixed(1)),
      fees: 0,
      nirfRank: apiNirfRank,
      image: realLogo,
      establishedYear: apiEstdYear,
      placementRate: placementRate || 85,
      avgPackage: avgPackage || 8.5,
      description: `Data fetched dynamically from external sources.`,
    }
  });

  return college;
}
