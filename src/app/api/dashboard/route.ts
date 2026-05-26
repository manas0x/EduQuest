import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const [savedColleges, recentSearches, comparisonHistory, applications, reviews, leads] = await Promise.all([
      prisma.savedCollege.findMany({
        where: { userId },
        include: { college: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
      prisma.recentSearch.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
      prisma.comparisonHistory.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
      prisma.application.findMany({
        where: { userId },
        include: { college: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.review.findMany({
        where: { userId },
        include: { college: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.lead.findMany({
        where: { userId },
        include: { college: true },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return NextResponse.json({
      savedColleges,
      recentSearches,
      comparisonHistory,
      applications,
      reviews,
      leads,
    });
  } catch (error) {
    console.error("Fetch dashboard error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
