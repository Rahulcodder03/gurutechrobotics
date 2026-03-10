import React from "react";
import { motion } from "framer-motion";
import { FaRobot, FaChalkboardTeacher, FaProjectDiagram, FaAward } from "react-icons/fa";

export default function WhyChooseUs() {

  const features = [
    {
      icon: <FaRobot />,
      title: "Practical Robotics Lab",
      desc: "Hands-on training with real hardware components and live robot building."
    },
    {
      icon: <FaChalkboardTeacher />,
      title: "Expert Trainers",
      desc: "Certified mentors guiding students step-by-step with personal attention."
    },
    {
      icon: <FaProjectDiagram />,
      title: "Project Based Learning",
      desc: "Students build real working projects instead of only theory learning."
    },
    {
      icon: <FaAward />,
      title: "Certification & Recognition",
      desc: "Professional certification validating real robotics expertise."
    }
  ];

  return (
    <section className="relative bg-[#0E1628] text-white py-32 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-400 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">

        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Why Choose <span className="text-cyan-400">GURUTECH</span>?
        </motion.h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-20">
          We combine real engineering practice, innovation mindset,
          and competition-level training to build future tech leaders.
        </p>

        {/* Premium Glass Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-xl transition duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="text-4xl text-cyan-400 mb-6">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}