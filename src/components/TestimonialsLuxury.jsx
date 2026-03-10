import { motion } from "framer-motion";

export default function TestimonialsLuxury() {

  const testimonials = [
    {
      name: "Amit Verma",
      role: "Parent",
      text: "My child gained real confidence and practical skills. This is not just a class, it’s real engineering training."
    },
    {
      name: "Neha Sharma",
      role: "Parent",
      text: "Winning state-level competitions boosted my child’s career direction. Highly recommended."
    },
    {
      name: "Rohan Singh",
      role: "Student",
      text: "Building real robots was an amazing experience. I want to become a robotics engineer now."
    }
  ];

  return (
    <section className="bg-[#0B1120] text-white py-32">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-20">
          What Parents & Students <span className="text-cyan-400">Say</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-xl"
            >
              <p className="text-gray-300 mb-6 text-sm">“{item.text}”</p>
              <h4 className="font-semibold">{item.name}</h4>
              <p className="text-gray-500 text-sm">{item.role}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}