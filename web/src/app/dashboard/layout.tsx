import { Sidebar } from "@/components/dashboard/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { SubNavbar } from "@/components/dashboard/SubNavbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <div className="flex flex-1 pt-[72px] h-[calc(100vh-72px)] overflow-hidden flex-col lg:flex-row">
        <SubNavbar />
        <div className="flex flex-1 h-full overflow-hidden">
          <Sidebar />
          <main className="flex-1 h-full overflow-y-auto relative">
            <div className="p-6 md:p-12 max-w-6xl mx-auto flex flex-col gap-10 pb-24">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
