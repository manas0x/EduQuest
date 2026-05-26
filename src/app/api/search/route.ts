import { NextResponse } from 'next/server';
import axios from 'axios';
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  try {
    // 1. Search local database
    const localResults = await prisma.college.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { city: { contains: query, mode: "insensitive" } },
          { state: { contains: query, mode: "insensitive" } },
        ],
      },
      take: 5,
    });

    const mappedLocal = localResults.map(c => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      city: c.city,
      state: c.state,
      logo: c.image,
      source: 'local'
    }));

    // 2. Search external API
    let externalResults: any[] = [];
    try {
      const response = await axios.get(`https://backend.college360.co.in/api/college360/v1/client/college/search/?search=${encodeURIComponent(query)}`);
      const output = response.data || [];
      externalResults = output.slice(0, 5).map((c: any) => {
        const logoUrl = c.logo ? (c.logo.startsWith('http') ? c.logo : `https://dfhe5ze0n4pxu.cloudfront.net/${c.logo}`) : '';
        let collegeName = c.name;
        let city = "India";
        if (c.name && c.name.includes(',')) {
          const parts = c.name.split(',');
          collegeName = parts[0].trim();
          city = parts[1].trim();
        }
        return {
          id: `${c.url}---${c.seriesId}`,
          slug: `${c.url}---${c.seriesId}`,
          name: collegeName,
          city: city,
          state: "India",
          logo: logoUrl,
          source: 'external'
        };
      });
    } catch (e) {
      console.error("External search failed");
    }

    // Combine results, prioritizing local ones and deduplicating by slug/id
    const uniqueMap = new Map();
    [...mappedLocal, ...externalResults].forEach(item => {
      const key = item.slug || item.id;
      if (!uniqueMap.has(key)) {
        uniqueMap.set(key, item);
      }
    });
    const combined = Array.from(uniqueMap.values()).slice(0, 10);

    return NextResponse.json({ results: combined, query });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
