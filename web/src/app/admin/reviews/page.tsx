import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import ReviewList from "./ReviewList";

export default async function AdminReviewsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') redirect('/dashboard');

  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: {
      user: { select: { name: true, email: true } },
      college: { select: { name: true, slug: true } }
    }
  });

  // Convert Date objects to strings for the client component if necessary
  const formattedReviews = reviews.map(review => ({
    ...review,
    createdAt: review.createdAt.toISOString()
  }));

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <ReviewList initialReviews={formattedReviews} />
    </main>
  );
}
