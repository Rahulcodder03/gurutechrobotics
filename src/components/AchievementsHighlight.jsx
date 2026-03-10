import { motion } from "framer-motion";

export default function AchievementsHighlight() {
  const stats = [
    { number: "15+", label: "Competition Wins" },
    { number: "100+", label: "Students Trained" },
    { number: "5+", label: "State Awards" },
    { number: "3", label: "National Recognitions" }
  ];

  return (
    <section className="bg-[#0E1628] text-white py-32">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-20">
          Achievements & <span className="text-cyan-400">Milestones</span>
        </h2>

        <div className="grid md:grid-cols-4 gap-10">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="bg-white/5 p-10 rounded-3xl border border-white/10"
            >
              <h3 className="text-4xl font-bold text-cyan-400 mb-4">
                {item.number}
              </h3>
              <p className="text-gray-400 text-sm">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}