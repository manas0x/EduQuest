import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import LeadList from "./LeadList";

export default async function AdminLeadsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') redirect('/dashboard');

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: {
      college: { select: { name: true, slug: true } }
    }
  });

  const formattedLeads = leads.map(lead => ({
    ...lead,
    createdAt: lead.createdAt.toISOString()
  }));

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <LeadList initialLeads={formattedLeads} />
    </main>
  );
}
