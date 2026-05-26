import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import UserList from "./UserList";

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') redirect('/dashboard');

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { reviews: true, applications: true }
      }
    }
  });

  const formattedUsers = users.map(user => ({
    ...user,
    createdAt: user.createdAt.toISOString()
  }));

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <UserList initialUsers={formattedUsers} />
    </main>
  );
}
