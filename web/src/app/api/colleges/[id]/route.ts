import { getCachedCollegeData } from "@/lib/api-cache";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    const college = await prisma.college.findFirst({
      where: {
        OR: [
          { id: id },
          { slug: id }
        ]
      },
      include: {
        courses: true,
        reviews: {
          include: {
            user: { select: { name: true, image: true, email: true } },
          },
          orderBy: { createdAt: "desc" },
        },
        scholarships: true,
      },
    });

    if (!college) {
      // Dynamic fallback for College360 search results
      let parsedName = "Unknown University";
      let city = "India";
      let realRating = 4.2;
      let realLogo = "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop";
      let realDescription = `Data fetched dynamically.`;
      let realBgImage = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop";
      let apiNirfRank: number | null = null;
      let apiEstdYear: number | null = null;
      let placementRate: number | null = null;
      let avgPackage: string | null = null;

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

      if (seriesId) {
        const apiData = await getCachedCollegeData(urlSegment, seriesId);
        if (apiData?.data && apiData.data.info) {
          const info = apiData.data.info;
          if (info.name && info.name.includes(',')) {
            const parts = info.name.split(',');
            parsedName = parts[0].trim();
            city = parts[1].trim(); 
          } else {
            parsedName = info.name;
          }

          if (info.logo) realLogo = `https://dfhe5ze0n4pxu.cloudfront.net/${info.logo}`;
          if (info.backgroundImg) realBgImage = `https://dfhe5ze0n4pxu.cloudfront.net/${info.backgroundImg}`;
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
          }

          if (apiData.data.address?.city?.city) {
            city = apiData.data.address.city.city;
          }

          if (info.collegePlacement && info.collegePlacement.length > 0) {
             const p = info.collegePlacement[0];
             if (p.yearWise && p.yearWise.length > 0) placementRate = parseInt(p.yearWise[0].placement);
             if (p.average) avgPackage = p.average;
          }
        }
      }

      const mockCollege = {
        id: id,
        name: parsedName,
        slug: id,
        city: city,
        state: "India",
        country: "India",
        rating: Number(realRating.toFixed(1)),
        fees: null,
        nirfRank: apiNirfRank,
        image: realLogo,
        establishedYear: apiEstdYear,
        placementRate: placementRate || 85, // dummy fallback
        avgPackage: avgPackage || "8.5", // dummy fallback
        description: realDescription,
        bgImage: realBgImage,
      };

      return NextResponse.json(mockCollege);
    }

    return NextResponse.json(college);
  } catch (error) {
    console.error("Fetch college error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
