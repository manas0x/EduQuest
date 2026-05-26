import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const collegeSchema = z.object({
  name: z.string().min(2).optional(),
  slug: z.string().min(2).optional(),
  description: z.string().optional().nullable(),
  city: z.string().min(2).optional(),
  state: z.string().min(2).optional(),
  country: z.string().optional(),
  fees: z.number().nonnegative().optional(),
  rating: z.number().min(0).max(5).optional(),
  nirfRank: z.number().optional().nullable(),
  image: z.string().url().optional().nullable(),
  establishedYear: z.number().optional().nullable(),
  placementRate: z.number().min(0).max(100).optional().nullable(),
  avgPackage: z.number().optional().nullable(),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const resolvedParams = await params;
    const id = resolvedParams.id;
    const body = await req.json();
    const validatedData = collegeSchema.parse(body);

    // If slug is being updated, check if it's unique
    if (validatedData.slug) {
      const existing = await prisma.college.findFirst({
        where: { 
          slug: validatedData.slug,
          NOT: { id }
        }
      });

      if (existing) {
        return NextResponse.json({ message: "Slug already exists" }, { status: 400 });
      }
    }

    const college = await prisma.college.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json({ message: "College updated successfully", college });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid input data", errors: error.issues }, { status: 400 });
    }
    console.error("Admin college update error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const resolvedParams = await params;
    const id = resolvedParams.id;

    await prisma.college.delete({
      where: { id },
    });

    return NextResponse.json({ message: "College deleted successfully" });
  } catch (error) {
    console.error("Admin college delete error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
