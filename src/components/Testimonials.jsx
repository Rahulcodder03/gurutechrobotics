import React from "react";
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Riya Sharma",
      role: "Parent",
      feedback:
        "GURUTECH Robotics Academy has completely transformed my child's interest in technology. The practical learning approach is amazing."
    },
    {
      name: "Aarav Verma",
      role: "Student",
      feedback:
        "I built my first robot here! The trainers explain everything in a simple and fun way."
    },
    {
      name: "Neha Gupta",
      role: "Parent",
      feedback:
        "Very professional training. My son gained confidence and technical skills in just 2 months."
    }
  ];

  return (
    <section className="relative bg-[#0B1120] text-white py-32 overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-400 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">

        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          What Our <span className="text-cyan-400">Students & Parents</span> Say
        </motion.h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-20">
          Real experiences from our robotics innovators and their families.
        </p>

        {/* Premium Glass Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-xl transition duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <FaQuoteLeft className="text-cyan-400 text-3xl mb-6" />

              <p className="text-gray-300 text-sm mb-8 leading-relaxed">
                “{item.feedback}”
              </p>

              <h4 className="font-semibold text-white">
                {item.name}
              </h4>

              <p className="text-gray-500 text-xs">
                {item.role}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}