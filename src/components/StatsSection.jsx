import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

export default function StatsSection() {
  const stats = [
    { number: 500, suffix: "+", label: "Students Trained" },
    { number: 120, suffix: "+", label: "Robots Built" },
    { number: 15, suffix: "+", label: "Competitions Participated" },
    { number: 50, suffix: "+", label: "Projects Completed" },
  ];

  return (
    <section className="bg-[#0F172A] py-24 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">

        <motion.h2
          className="text-4xl font-bold mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our <span className="text-cyan-400">Achievements</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-[#1E293B] p-10 rounded-2xl shadow-xl hover:scale-105 transition duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <h3 className="text-4xl font-extrabold text-cyan-400 mb-3">
                <CountUp end={stat.number} duration={3} />{stat.suffix}
              </h3>
              <p className="text-gray-300 text-sm tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}