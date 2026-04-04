import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function ProgramsSection() {
  return (
    <section className="relative bg-[#0B1120] text-white py-32 overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-24">
          <h2 className="text-5xl font-bold tracking-tight">
            Structured <span className="text-cyan-400">Robotics Journey</span>
          </h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
            From foundational engineering skills to advanced intelligent systems,
            we shape future robotics innovators.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* FOUNDATION */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl"
          >
            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
              Foundation Program
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li>✔ Robotics Fundamentals</li>
              <li>✔ Basic Electronics</li>
              <li>✔ Logical Thinking Development</li>
              <li>✔ Mini Robot Builds</li>
            </ul>

            <p className="mt-6 text-gray-500 text-sm">
              Ideal for beginners starting their robotics journey.
            </p>
          </motion.div>

          {/* INNOVATION */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl"
          >
            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
              Innovation Program
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li>✔ Arduino Programming</li>
              <li>✔ Sensor Integration</li>
              <li>✔ IoT Basics</li>
              <li>✔ Smart Automation Projects</li>
            </ul>

            <p className="mt-6 text-gray-500 text-sm">
              Hands-on development with real-world robotics systems.
            </p>
          </motion.div>

          {/* ADVANCED */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl"
          >
            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
              Advanced Tech Program
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li>✔ AI & Machine Learning Basics</li>
              <li>✔ Embedded Systems</li>
              <li>✔ Advanced Robotics Design</li>
              <li>✔ Capstone Innovation Project</li>
            </ul>

            <p className="mt-6 text-gray-500 text-sm">
              For serious learners aiming for competitions & tech careers.
            </p>
          </motion.div>

        </div>

        {/* Certification Block */}
        <Link to="/achievements">
          <div className="mt-28 bg-gradient-to-r from-blue-600/20 to-cyan-400/20 border border-white/10 rounded-3xl p-16 text-center backdrop-blur-xl cursor-pointer hover:scale-[1.02] transition duration-300">
            <h3 className="text-3xl font-bold mb-6">
              Certification & Recognition
            </h3>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Students receive official Gurutech Robotics Certification validating
              their technical expertise and real-world project skills.
            </p>
          </div>
        </Link>

        {/* Learning Outcomes */}
        <div className="mt-28 text-center">
          <h3 className="text-3xl font-bold mb-12">
            Learning Outcomes
          </h3>

          <div className="grid md:grid-cols-3 gap-8 text-gray-300 text-sm">
            <div>🚀 Practical Robotics Expertise</div>
            <div>💡 Advanced Problem Solving</div>
            <div>⚙️ Hardware & Software Integration</div>
            <div>📡 Automation & IoT Knowledge</div>
            <div>🧠 Logical & Computational Thinking</div>
            <div>🏆 Competition-Ready Skills</div>
          </div>
        </div>






        {/* Premium CTA */}
        <div className="mt-24 text-center">
          <button
            onClick={() => {
              const message = "Hi, I want to enroll in Gurutech Robotics Program.";
              const phoneNumber = "919111423264";
              const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
              window.open(url, "_blank");
            }}
            className="bg-gradient-to-r from-cyan-400 to-blue-600 px-12 py-4 rounded-full font-semibold text-white shadow-xl hover:scale-110 transition duration-300"
          >
            Start Your Robotics Journey 🚀
          </button>

        </div>

      </div>
    </section>
  );
}