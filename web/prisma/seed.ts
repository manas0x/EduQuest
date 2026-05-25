import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Create dummy user
  const hashedPassword = await bcrypt.hash("password123", 10);
  const user = await prisma.user.upsert({
    where: { email: "student@eduquest.in" },
    update: {},
    create: {
      email: "student@eduquest.in",
      name: "Demo Student",
      password: hashedPassword,
    },
  });

  console.log(`Created user: ${user.email}`);

  // 1.1 Create Admin User
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@eduquest.in" },
    update: {},
    create: {
      email: "admin@eduquest.in",
      name: "Super Admin",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  console.log(`Created admin: ${admin.email}`);
  const iitDelhi = await prisma.college.upsert({
    where: { slug: "iit-delhi" },
    update: {},
    create: {
      name: "IIT Delhi",
      slug: "iit-delhi",
      city: "New Delhi",
      state: "Delhi",
      rating: 4.8,
      fees: 1250000,
      establishedYear: 1961,
      placementRate: 98.5,
      avgPackage: 25.5,
      description: "Indian Institute of Technology Delhi is a public engineering and research institute.",
      courses: {
        create: [
          { name: "B.Tech in Computer Science", duration: "4 Years", fees: 1250000, degreeType: "UG" },
          { name: "M.Tech in AI", duration: "2 Years", fees: 800000, degreeType: "PG" },
        ],
      },
    },
  });

  const bitsPilani = await prisma.college.upsert({
    where: { slug: "bits-pilani" },
    update: {},
    create: {
      name: "BITS Pilani",
      slug: "bits-pilani",
      city: "Pilani",
      state: "Rajasthan",
      rating: 4.7,
      fees: 1850000,
      establishedYear: 1964,
      placementRate: 96.0,
      avgPackage: 20.0,
      description: "Birla Institute of Technology & Science, Pilani is a private deemed university.",
      courses: {
        create: [
          { name: "B.E. in Computer Science", duration: "4 Years", fees: 1850000, degreeType: "UG" },
        ],
      },
    },
  });

  console.log("Colleges seeded.");

  // 3. Create Scholarships
  await prisma.scholarship.createMany({
    skipDuplicates: true,
    data: [
      {
        title: "KVPY Fellowship",
        amount: "₹1,00,000",
        eligibility: "Top rankers in science stream",
      },
      {
        title: "Reliance Foundation Scholarship",
        amount: "₹2,00,000",
        eligibility: "Merit-cum-means for UG students",
      },
    ],
  });

  console.log("Scholarships seeded.");
  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
