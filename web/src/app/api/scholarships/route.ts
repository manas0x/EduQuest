import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const collegeId = searchParams.get("collegeId");

    const where = collegeId ? { collegeId } : {};

    const scholarships = await prisma.scholarship.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        college: { select: { name: true, slug: true } },
      },
    });

    return NextResponse.json({ data: scholarships });
  } catch (error) {
    console.error("Fetch scholarships error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
