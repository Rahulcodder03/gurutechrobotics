import { motion } from "framer-motion";

export default function ProjectsShowcase() {
  const projects = [
    {
      title: "Line Follower Robot",
      desc: "Autonomous robot that follows track using sensors.",
      img: "/pro-1.jpg"
    },
    {
      title: "Smart Home Automation",
      desc: "IoT-based smart control system.",
      img: "/pro-1.jpeg"
    },
    {
      title: "AI Vision Bot",
      desc: "Object detection based intelligent robot.",
      img: "/pro-3.webp"
    },
    {
      title: "Drone Prototype",
      desc: "Student-built quadcopter model.",
      img: "/pro-4.jpg"
    }
  ];

  return (
    <section className="bg-[#0E1628] text-white py-32">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold">
            Student <span className="text-cyan-400">Projects Showcase</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Real robots built by our young innovators.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl border border-white/10"
            >
              <img
                src={project.img}
                alt={project.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {project.desc}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}