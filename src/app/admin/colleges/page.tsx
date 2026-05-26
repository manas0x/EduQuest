import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import CollegeList from "./CollegeList";

export default async function AdminCollegesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') redirect('/dashboard');

  const colleges = await prisma.college.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <CollegeList initialColleges={colleges} />
    </main>
  );
}
