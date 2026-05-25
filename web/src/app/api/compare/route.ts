import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const compareSchema = z.object({
  collegeIds: z.array(z.string()).min(2).max(4),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    const body = await req.json();
    const { collegeIds } = compareSchema.parse(body);

    // Fetch colleges to compare
    const colleges = await prisma.college.findMany({
      where: {
        id: { in: collegeIds },
      },
      include: {
        courses: true,
      },
    });

    // Optionally save comparison history for authenticated users
    if (userId) {
      await prisma.comparisonHistory.create({
        data: {
          userId,
          collegeIds,
        },
      });
    }

    return NextResponse.json({ data: colleges }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid input data", errors: error.issues }, { status: 400 });
    }
    console.error("Compare colleges error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
