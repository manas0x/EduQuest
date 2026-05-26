import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const collegeSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  country: z.string().default("India"),
  fees: z.number().nonnegative(),
  rating: z.number().min(0).max(5).default(0),
  nirfRank: z.number().optional().nullable(),
  image: z.string().url().optional().nullable(),
  establishedYear: z.number().optional().nullable(),
  placementRate: z.number().min(0).max(100).optional().nullable(),
  avgPackage: z.number().optional().nullable(),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = collegeSchema.parse(body);

    // Check if slug is unique
    const existing = await prisma.college.findUnique({
      where: { slug: validatedData.slug }
    });

    if (existing) {
      return NextResponse.json({ message: "Slug already exists" }, { status: 400 });
    }

    const college = await prisma.college.create({
      data: validatedData,
    });

    return NextResponse.json({ message: "College created successfully", college }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid input data", errors: error.issues }, { status: 400 });
    }
    console.error("Admin college create error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
