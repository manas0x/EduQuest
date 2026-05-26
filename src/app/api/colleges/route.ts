import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || searchParams.get("category") || "university";
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    // Fetch from external API
    const response = await axios.get(`https://backend.college360.co.in/api/college360/v1/client/college/search/?search=${encodeURIComponent(search)}`);
    const externalColleges = response.data || [];

    // Map external data to our CollegeCard format
    const mappedColleges = externalColleges.map((c: any) => {
      let collegeName = c.name;
      let city = "India";
      if (c.name && c.name.includes(',')) {
        const parts = c.name.split(',');
        collegeName = parts[0].trim();
        city = parts[1].trim();
      }
      
      const logoUrl = c.logo 
        ? (c.logo.startsWith('http') ? c.logo : `https://dfhe5ze0n4pxu.cloudfront.net/${c.logo}`) 
        : "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2866&auto=format&fit=crop";

      return {
        id: `${c.url}---${c.seriesId}`,
        slug: `${c.url}---${c.seriesId}`,
        name: collegeName,
        city: city,
        state: "India",
        rating: 4.2, // Default rating as API search doesn't return full details
        fees: 0,
        image: logoUrl,
      };
    });

    // Handle rudimentary pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedColleges = mappedColleges.slice(startIndex, endIndex);

    return NextResponse.json({
      data: paginatedColleges,
      meta: {
        total: mappedColleges.length,
        page,
        limit,
        totalPages: Math.ceil(mappedColleges.length / limit) || 1,
      },
    });
  } catch (error) {
    console.error("Fetch colleges error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
