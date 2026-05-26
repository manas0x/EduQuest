import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const reviewSchema = z.object({
  collegeId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !session.user.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { collegeId, rating, comment } = reviewSchema.parse(body);

    const userId = session.user.id;

    const review = await prisma.review.create({
      data: {
        userId,
        collegeId,
        rating,
        comment,
      },
    });

    // Update college average rating
    const aggregates = await prisma.review.aggregate({
      where: { collegeId },
      _avg: { rating: true },
    });

    if (aggregates._avg.rating) {
      await prisma.college.update({
        where: { id: collegeId },
        data: { rating: aggregates._avg.rating },
      });
    }

    return NextResponse.json({ message: "Review added successfully", review }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid input data", errors: error.issues }, { status: 400 });
    }
    console.error("Add review error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
