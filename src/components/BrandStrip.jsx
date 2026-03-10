export default function BrandStrip() {
  return (
    <section className="bg-[#0E1628] border-y border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-10 text-gray-300 text-sm md:text-base">

        <div className="flex items-center gap-2">
          🏆 <span>State Level Champions</span>
        </div>

        <div className="flex items-center gap-2">
          🥇 <span>National Gold Winner</span>
        </div>

        <div className="flex items-center gap-2">
          🎖 <span>Shilpkaar Mentor Award 2024 & 2025</span>
        </div>

        <div className="flex items-center gap-2">
          🌍 <span>International Participation – Malaysia 2026</span>
        </div>

      </div>
    </section>
  );
}