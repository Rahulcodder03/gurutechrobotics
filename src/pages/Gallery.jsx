import { motion } from "framer-motion";

export default function Gallery() {

  const images = [
    "/lab3.jpeg",
    "/lab2.jpg",
    "/lab4.jpg",
    "/lab5.avif",
    "/lab6.jpeg",
    "/lab7.avif"
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-[#0F172A] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Robotics <span className="text-cyan-400">Gallery</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Explore our lab sessions, workshops and student innovation moments.
        </p>
      </section>

      {/* IMAGE GRID */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img, index) => (
              <motion.div
                key={index}
                className="overflow-hidden rounded-2xl shadow-xl group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <img
                  src={img}
                  alt="Robotics Lab"
                  className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
                />
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}