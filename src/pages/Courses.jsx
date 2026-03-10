export default function Courses() {
  return (
    <section className="min-h-screen bg-[#0F172A] text-white pt-32 px-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-8">
          Our <span className="text-cyan-400">Courses</span>
        </h1>

        <div className="space-y-10">

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-cyan-400/20">
            <h2 className="text-2xl text-cyan-400 font-semibold mb-4">
              Robotics Beginner
            </h2>
            <p className="text-gray-400">
              Introduction to robotics, basic electronics, motors,
              sensors and project building for students 8+.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-cyan-400/20">
            <h2 className="text-2xl text-cyan-400 font-semibold mb-4">
              Advanced Robotics
            </h2>
            <p className="text-gray-400">
              Automation systems, IoT, advanced sensors and robotics competitions.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-cyan-400/20">
            <h2 className="text-2xl text-cyan-400 font-semibold mb-4">
              Drone & AI Program
            </h2>
            <p className="text-gray-400">
              Drone building, aeromodelling, AI coding and real-world applications.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}