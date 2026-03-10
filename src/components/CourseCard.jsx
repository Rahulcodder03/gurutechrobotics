export default function CourseCard({ title, desc }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-8 hover:scale-105 transition duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.4)]">
      
      <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
        {title}
      </h3>

      <p className="text-gray-400 mb-6">
        {desc}
      </p>

      <button className="border border-cyan-400 text-cyan-400 px-5 py-2 rounded-full hover:bg-cyan-400 hover:text-black transition">
        Learn More
      </button>
    </div>
  );
}