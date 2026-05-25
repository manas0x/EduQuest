import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EduQuest - Find the Right College for Your Future",
  description: "Discover top institutions in India, compare programs, and make informed decisions with our comprehensive educational platform. Official NIRF rankings, detailed reviews, and live placement data.",
  keywords: "college, university, education, india, nirf rankings, admission, students, engineering, mba, medical",
  openGraph: {
    title: "EduQuest - Discover Top Colleges",
    description: "Discover top institutions, compare programs, and make informed decisions with our comprehensive educational platform.",
    url: "https://eduquest.vercel.app",
    siteName: "EduQuest",
    locale: "en_IN",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased light`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-surface-container-lowest text-on-surface font-body-md antialiased min-h-screen flex flex-col">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
