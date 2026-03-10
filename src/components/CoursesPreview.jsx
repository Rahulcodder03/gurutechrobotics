import React from "react";
import { motion } from "framer-motion";
import { FaRobot, FaMicrochip, FaBrain, FaPaperPlane } from "react-icons/fa";

export default function CoursesPreview() {
  const courses = [
    {
      icon: <FaRobot />,
      title: "Beginner Robotics",
      desc: "Learn basics of electronics, motors and build your first robot.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FaMicrochip />,
      title: "Arduino & Sensors",
      desc: "Program Arduino boards and work with real sensors.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <FaPaperPlane />,   // ✅ Fixed here
      title: "Drone & Aeromodelling",
      desc: "Understand drone structure and flying mechanics.",
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: <FaBrain />,
      title: "AI & Automation",
      desc: "Build smart systems using automation concepts.",
      color: "bg-green-100 text-green-600"
    }
  ];

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        
        <motion.h2 
          className="text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our <span className="text-blue-600">Courses</span>
        </motion.h2>

        <p className="text-gray-500 max-w-2xl mx-auto mb-16">
          Structured programs designed to make students future-ready in robotics and technology.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-3"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className={`w-14 h-14 flex items-center justify-center rounded-full mb-6 mx-auto ${course.color}`}>
                <div className="text-2xl">{course.icon}</div>
              </div>

              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                {course.title}
              </h3>

              <p className="text-gray-500 text-sm">
                {course.desc}
              </p>
            </motion.div>
          ))}
        </div>

       

      </div>
    </section>
  );
}