import { motion } from "framer-motion";

export default function InnovationLabShowcase() {
  return (
    <section className="bg-[#0B1120] text-white py-32">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/images/lab.webp"
            alt="Robotics Lab"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl font-bold mb-8">
            Inside Our <span className="text-cyan-400">Innovation Lab</span>
          </h2>

          <p className="text-gray-400 mb-8">
            Our advanced robotics lab is designed to provide real-world 
            engineering exposure with professional tools and hardware.
          </p>

          <ul className="space-y-4 text-gray-300">
            <li>✔ Advanced Robotics Equipment</li>
            <li>✔ Sensor Testing & Automation Setup</li>
            <li>✔ Drone Development Zone</li>
            <li>✔ Simulation & Coding Stations</li>
          </ul>

          <button
            onClick={() => {
              const message = "Hi, I want to visit Gurutech Robotics Lab.";
              const phoneNumber = "919111423264";
              const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
              window.open(url, "_blank");
            }}
            className="mt-10 bg-gradient-to-r from-cyan-400 to-blue-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Schedule Lab Visit
          </button>

        </motion.div>

      </div>
    </section>
  );
}