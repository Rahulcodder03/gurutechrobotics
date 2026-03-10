import { motion } from "framer-motion";

export default function Projects() {

  const projects = [
    {
      title: "Obstacle Avoiding Robot",
      desc: "Built using ultrasonic sensors and Arduino for automatic navigation.",
      img: "/project1.jpeg"
    },
    {
      title: "Smart Agriculture System",
      desc: "Automated soil monitoring and irrigation control system.",
      img: "/project2.jpg"
    },
    {
      title: "Fire Detection Model",
      desc: "Flame sensor based alert system for safety applications.",
      img: "/project3.jpg"
    }
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-[#0F172A] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Student <span className="text-cyan-400">Projects</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Innovative robotics solutions designed and built by our students.
        </p>
      </section>

      {/* PROJECT CARDS */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 hover:-translate-y-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </section>
    </>
  );
}