// External API Integration for Unified Search

export interface UnifiedSearchResponse {
  id: string;
  name: string;
  location: string;
  source: "eduquest" | "careers360" | "collegedb";
  rating?: number;
}

export async function fetchFromCareers360(query: string): Promise<UnifiedSearchResponse[]> {
  try {
    // Mock API call to Careers360
    console.log(`Fetching from Careers360 for: ${query}`);
    return [];
  } catch (error) {
    console.error("Careers360 API error", error);
    return [];
  }
}

export async function fetchFromCollegeDB(query: string): Promise<UnifiedSearchResponse[]> {
  try {
    // Mock API call to collegedb
    console.log(`Fetching from CollegeDB for: ${query}`);
    return [];
  } catch (error) {
    console.error("CollegeDB API error", error);
    return [];
  }
}

export async function getUnifiedSearchResults(query: string, localResults: any[]): Promise<UnifiedSearchResponse[]> {
  const formattedLocalResults = localResults.map((c) => ({
    id: c.id,
    name: c.name,
    location: `${c.city}, ${c.state}`,
    source: "eduquest" as const,
    rating: c.rating,
  }));

  // In production, uncomment to fetch external APIs in parallel
  // const [c360, cdb] = await Promise.all([
  //   fetchFromCareers360(query),
  //   fetchFromCollegeDB(query),
  // ]);
  
  const c360: UnifiedSearchResponse[] = [];
  const cdb: UnifiedSearchResponse[] = [];

  const combined = [...formattedLocalResults, ...c360, ...cdb];

  // Remove duplicates based on normalized name
  const unique = combined.reduce((acc, current) => {
    const x = acc.find((item) => item.name.toLowerCase().trim() === current.name.toLowerCase().trim());
    if (!x) {
      return acc.concat([current]);
    } else {
      return acc;
    }
  }, [] as UnifiedSearchResponse[]);

  return unique;
}
