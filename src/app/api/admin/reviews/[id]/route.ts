import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { ReviewStatus } from "@prisma/client";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { status } = body;

    if (!Object.values(ReviewStatus).includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    const review = await prisma.review.update({
      where: { id },
      data: { status },
      include: { college: true }
    });

    // If approved, update college average rating
    if (status === ReviewStatus.APPROVED) {
      const aggregates = await prisma.review.aggregate({
        where: { 
          collegeId: review.collegeId,
          status: ReviewStatus.APPROVED
        },
        _avg: { rating: true },
      });

      if (aggregates._avg.rating) {
        await prisma.college.update({
          where: { id: review.collegeId },
          data: { rating: aggregates._avg.rating },
        });
      }
    }

    return NextResponse.json({ message: `Review ${status.toLowerCase()} successfully`, review });
  } catch (error) {
    console.error("Admin review update error:", error);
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

    const { id } = await params;

    await prisma.review.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error("Admin review delete error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
