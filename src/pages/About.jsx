import { motion } from "framer-motion";

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0F172A] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">
          About <span className="text-cyan-400">GURUTECH Robotics Academy</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Building future innovators through practical robotics and technology education.
        </p>å
      </section>

      {/* INTRO SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Who We Are
            </h2>
            <p className="text-gray-600 mb-4">
              GURUTECH Robotics Academy is dedicated to empowering school students 
              with practical knowledge in robotics, automation and innovation.
            </p>
            <p className="text-gray-600">
              We focus on hands-on training, real hardware projects and building 
              confidence in young learners through creative engineering solutions.
            </p>
          </div>

          <div className="bg-gray-100 rounded-2xl h-80 flex items-center justify-center text-gray-400">
          <img
            src="/images/lab.webp"
            alt="expertise"
            className="w-full h-full object-cover rounded-lg shadow-xl"
          />
          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-16">
            Our Mission & Vision
          </h2>

          <div className="grid md:grid-cols-2 gap-10">

            <motion.div
              className="bg-white p-10 rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-2xl font-semibold mb-4 text-blue-600">
                Our Mission
              </h3>
              <p className="text-gray-600">
                To provide practical robotics education that develops creativity,
                innovation and problem-solving skills among school students.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-10 rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-2xl font-semibold mb-4 text-cyan-600">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To build 1000+ young innovators by 2028 and make robotics education
                accessible to every student.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* FOUNDER MESSAGE */}
      {/* FOUNDER MESSAGE */}
      <section className="bg-[#0F172A] py-24 text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* TEXT SIDE (LEFT) */}
          <motion.div
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Founder’s <span className="text-cyan-400">Message</span>
            </h2>

            <p className="text-gray-300 mb-4 leading-relaxed">
              At GURUTECH Robotics Academy, our mission is to empower young minds 
              with practical technical knowledge and innovative thinking.
            </p>

            <p className="text-gray-300 mb-4 leading-relaxed">
              We believe that robotics is not just about machines — it is about 
              developing creativity, confidence and problem-solving skills 
              that prepare students for the future.
            </p>

            <p className="text-gray-400 font-semibold mt-6">
              — Rahul Rathore  
              <br />
              Founder, GURUTECH Robotics Academy
            </p>
          </motion.div>

          {/* IMAGE SIDE (RIGHT) */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/nijman.jpeg"
                alt="Founder GURUTECH Robotics Academy Indore"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* TEACHING METHOD */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-12">
            Our Teaching Method
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
              <h3 className="font-semibold mb-3">Live Teaching</h3>
              <p className="text-gray-600 text-sm">
                Interactive classroom sessions with expert trainers.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
              <h3 className="font-semibold mb-3">Simulator Practice</h3>
              <p className="text-gray-600 text-sm">
                Virtual robotics simulations to strengthen concepts.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
              <h3 className="font-semibold mb-3">Real Projects</h3>
              <p className="text-gray-600 text-sm">
                Build working robots and automation systems.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-20 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Your Robotics Journey? 🚀
        </h2>
        <a
          href="/admissions"
          className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300"
        >
          Apply Now
        </a>
      </section>
    </>
  );
}