import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B] text-white overflow-hidden">

      {/* Background Blur Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600 opacity-30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-600 opacity-30 rounded-full blur-3xl"></div>

      {/* Container */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-28 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-orange-500 font-semibold tracking-widest uppercase mb-4">
            Build Smart. Think Future.
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Future Robotics Engineers <br />
            <span className="text-blue-500">Start Here 🚀</span>
          </h1>

          <p className="text-gray-300 text-lg mb-8 max-w-lg">
            2 Month Professional Robotics Training for School Students (8+ Years).
            Live Teaching + Simulator Based Learning.
          </p>

          {/* Features */}
          <div className="space-y-3 mb-8">
            {[
              "Practical Lab Training",
              "Real Hardware Projects",
              "Certification Provided",
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <FaCheckCircle className="text-green-400" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            
            {/* ENROLL BUTTON */}
            <Link to="/admissions">
              <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-semibold shadow-xl hover:scale-105 transition duration-300">
                Enroll Now
              </button>
            </Link>

            {/* DOWNLOAD BROCHURE */}
            <a 
              href="/brochure.pdf" 
              download
            >
              <button className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-semibold shadow-xl hover:scale-105 transition duration-300">
                Download Brochure
              </button>
            </a>

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/images/hero.png"
              alt="Robotics Training Indore"
              className="w-[100%] max-w-lg object-cover animate-float"
            />
          </div>
        </motion.div>
      </div>

      {/* Floating Animation */}
      <style>
        {`
          .animate-float {
            animation: float 5s ease-in-out infinite;
          }

          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
}