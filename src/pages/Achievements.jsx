import { motion } from "framer-motion";
import StatsSection from "../components/StatsSection";

export default function Achievements() {

 const competitions = [
  {
    title: "Shilpkaar Award",
    year: "2024 & 2025",
    position: "🏆 Robotics Mentor Award",
    desc: "Awarded Robotics Mentor Shilpkaar Award for excellence in robotics training and innovation."
  },
  {
    title: "International Robotics Competition",
    year: "May 2025 (Malaysia)",
    position: "🌍 International Participation",
    desc: "Selected to participate in International Robotics Competition in Malaysia."
  },
  {
    title: "IRC Avishkaar Competition",
    year: "2024",
    position: "🥈 Senior Level – 2nd Position",
    desc: "Secured second position at Senior Level in IRC Avishkaar Robotics Competition."
  },
  {
    title: "IRC Avishkaar Competition – State Level",
    year: "2025",
    position: "🥇 Senior – Gold | 🥈 Senior – Silver",
    desc: "Our Senior teams secured both Gold and Silver medals at State Level."
  },
  {
    title: "IRC Avishkaar Competition – State Level",
    year: "2025",
    position: "🥇 Junior – Gold | 🥈 Junior – Silver",
    desc: "Junior teams achieved Gold and Silver positions at State Level."
  },
  {
    title: "IRC Avishkaar Competition – State Level",
    year: "2025",
    position: "🥈 Middle Level – Silver",
    desc: "Middle category team secured Silver medal at State Level."
  },
  {
    title: "IRC Avishkaar Competition – National Level",
    year: "2025",
    position: "🥇 Senior – Gold Winner",
    desc: "Senior category team won Gold at National Level."
  },
  {
    title: "IRC Avishkaar Competition – National Level",
    year: "2025",
    position: "🏅 Junior – 4th Position | 🏅 Middle – 4th Position",
    desc: "Junior and Middle category teams secured 4th position at National Level."
  },
  
];
  const certificates = [
    "/bhis-s.JPG",
    "/bhis-j.JPG",
    "/achs-s.JPG",
    "/achs-m.JPG",
    "/achs-j.JPG",
    "/2024.jpg",
    "/gold.JPG",
    "/award.JPG"
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-[#0F172A] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Our Achievements & <span className="text-cyan-400">Milestones 🏆</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Celebrating innovation, competitions & student excellence.
        </p>
      </section>

      {/* STATS SECTION */}
      <StatsSection />

      {/* ===================== */}
      {/* COMPETITION CARDS */}
      {/* ===================== */}

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-gray-800 mb-16">
            Competition <span className="text-blue-600">Wins</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {competitions.map((comp, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm mb-4">
                  {comp.year}
                </span>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {comp.title}
                </h3>

                <p className="text-green-600 font-bold mb-4">
                  {comp.position}
                </p>

                <p className="text-gray-600 text-sm">
                  {comp.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ===================== */}
      {/* CERTIFICATE GALLERY */}
      {/* ===================== */}

      <section className="bg-[#0F172A] py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-16">
            Certificates & <span className="text-cyan-400">Recognition</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((img, index) => (
              <motion.div
                key={index}
                className="overflow-hidden rounded-2xl shadow-xl group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <img
                  src={img}
                  alt="Certificate"
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* FUTURE VISION CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-20 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">
          Building 1000+ Young Innovators by 2028 🚀
        </h2>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300">
          Join Our Next Batch
        </button>
      </section>
    </>
  );
}