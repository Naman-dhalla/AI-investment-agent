import Hero from "@/components/Hero";
import SearchSection from "@/components/SearchSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#1e3a8a_0%,#020617_35%,#000000_100%)] text-white overflow-x-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-cyan-500 blur-[120px]" />
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-blue-700 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-14">

        <Hero />

        <SearchSection />

      </div>

    </main>
  );
}