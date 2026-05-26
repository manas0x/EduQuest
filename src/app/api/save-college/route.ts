import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import { ensureCollegeExists } from "@/lib/collegeHelpers";

const saveCollegeSchema = z.object({
  collegeId: z.string(),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { collegeId } = saveCollegeSchema.parse(body);

    const college = await ensureCollegeExists(collegeId);
    const actualCollegeId = college.id;

    const userId = (session.user as any).id;

    // Check if already saved
    const existingSave = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId,
          collegeId: actualCollegeId,
        },
      },
    });

    if (existingSave) {
      // Toggle off if already saved
      await prisma.savedCollege.delete({
        where: { id: existingSave.id },
      });
      return NextResponse.json({ message: "College removed from saved list", saved: false }, { status: 200 });
    } else {
      // Save
      await prisma.savedCollege.create({
        data: {
          userId,
          collegeId: actualCollegeId,
        },
      });
      return NextResponse.json({ message: "College saved successfully", saved: true }, { status: 201 });
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid input data", errors: error.issues }, { status: 400 });
    }
    console.error("Save college error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
