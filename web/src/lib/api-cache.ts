// Standard fetch with revalidation is enough for these API calls in Next.js
// using unstable_cache was causing Turbopack resolution issues in this environment.

export async function getCachedCollegeData(urlSegment: string, seriesId: string) {
  try {
    const res = await fetch(
      `https://backend.college360.co.in/api/college360/v1/client/find-college-by-url?url=${urlSegment}&seriesId=${seriesId}`,
      { next: { revalidate: 86400, tags: ["college-data"] } } // Cache for 24 hours
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("College360 Fetch Error:", error);
    return null;
  }
}

export async function searchCachedCollege(query: string) {
  try {
    const res = await fetch(
      `https://backend.college360.co.in/api/college360/v1/client/college/search/?search=${encodeURIComponent(query)}`,
      { next: { revalidate: 86400, tags: ["college-search"] } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("College360 Search Error:", error);
    return null;
  }
}

export async function getCachedWikiData(query: string) {
  try {
    const res = await fetch(
      `https://en.wikipedia.org/w/rest.php/v1/search/page?q=${encodeURIComponent(query)}&limit=1`,
      { 
        headers: { 'User-Agent': 'EduQuest/1.0 (https://github.com/manas)' },
        next: { revalidate: 604800, tags: ["wiki-data"] } // Cache for 7 days
      }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Wikipedia Fetch Error:", error);
    return null;
  }
}

export async function getCachedCollegeDuniaData(query: string) {
  try {
    const res = await fetch(
      `https://collegedunia.com/web-api/nc/global-search?page_type=in&countryId=2&term=${encodeURIComponent(query)}`,
      { 
        headers: { 'User-Agent': 'Mozilla/5.0' },
        next: { revalidate: 86400, tags: ["collegedunia-data"] }
      }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("CollegeDunia Fetch Error:", error);
    return null;
  }
}
