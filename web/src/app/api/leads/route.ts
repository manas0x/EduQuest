import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import { ensureCollegeExists } from "@/lib/collegeHelpers";

const leadSchema = z.object({
  collegeId: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string(),
  intendedMajor: z.string(),
  message: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    const body = await req.json();
    const validatedData = leadSchema.parse(body);

    await ensureCollegeExists(validatedData.collegeId);

    const lead = await prisma.lead.create({
      data: {
        ...validatedData,
        userId: userId || null,
      },
    });

    return NextResponse.json({ message: "Lead submitted successfully", lead }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Invalid input data", errors: error.issues }, { status: 400 });
    }
    console.error("Lead submission error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
