import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTrophy, FaFlask, FaProjectDiagram } from "react-icons/fa";
import Achievements from "./Achievements";

export default function Portfolio() {

  const sections = [
    {
      icon: <FaTrophy />,
      title: "Achievements",
      desc: "Competition wins, awards and student milestones.",
      link: "/portfolio/achievements",
      color: "text-yellow-500"
    },
    {
      icon: <FaFlask />,
      title: "Lab Gallery",
      desc: "Inside look at our robotics lab and hands-on sessions.",
      link: "/portfolio/gallery",
      color: "text-cyan-500"
    },
    {
      icon: <FaProjectDiagram />,
      title: "Student Projects",
      desc: "Innovative robotics and automation projects built by students.",
      link: "/portfolio/projects",
      color: "text-purple-500"
    }
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-[#0F172A] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Our <span className="text-cyan-400">Portfolio</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Explore our achievements, lab activities and student innovations.
        </p>
      </section>

      {/* PREVIEW CARDS */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {sections.map((item, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-10 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-3"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className={`text-5xl mb-6 ${item.color}`}>
                  {item.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-500 mb-6">
                  {item.desc}
                </p>

                <Link
                  to={item.link}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition duration-300"
                >
                  Explore
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA STRIP */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-20 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">
          Innovation Starts Here 🚀
        </h2>
        <Link
          to="/admissions"
          className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300"
        >
          Apply Now
        </Link>
    
      </section>
    </>
  );
}