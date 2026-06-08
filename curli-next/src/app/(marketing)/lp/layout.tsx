import Navbar from "@/src/components/ui/Navbar";

export default function LandingPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#fbf7f2]">
      <Navbar />
      <div className="top-0 left-0 flex min-h-screen flex-col gap-28 p-4 pt-32">
        {children}
      </div>
    </div>
  );
}
