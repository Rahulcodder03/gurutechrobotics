import { motion } from "framer-motion";

export default function HeroPremium() {
    return (
        <section className="relative bg-[#0B1120] text-white overflow-hidden">

            {/* Background Glow Effects */}
            <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400 opacity-20 blur-3xl rounded-full"></div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-32 grid lg:grid-cols-2 gap-16 items-center">

                {/* LEFT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: -80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <p className="text-cyan-400 uppercase tracking-widest mb-6 font-semibold">
                        Robotics • AI • Automation
                    </p>

                    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-8">
                        India’s Next Generation <br />
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                            Robotics Engineers
                        </span>{" "}
                        Start Here
                    </h1>

                    <p className="text-gray-400 text-lg mb-10 max-w-xl">
                        Hands-on robotics training designed for school students.
                        Build real robots, compete at state & national levels,
                        and develop future-ready tech skills.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-6">

                        {/* WhatsApp CTA */}
                        <button
                            onClick={() => {
                                const message = "Hi, I want to enroll in Gurutech Robotics Academy.";
                                const phoneNumber = "919111423264";
                                const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                                window.open(url, "_blank");
                            }}
                            className="bg-gradient-to-r from-cyan-400 to-blue-600 px-8 py-4 rounded-full font-semibold shadow-xl hover:scale-110 transition duration-300"
                        >
                            Apply Now 🚀
                        </button>

                        {/* Secondary Button */}
                        <a
                            href="#programs"
                            className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition duration-300"
                        >
                            Explore Programs
                        </a>

                    </div>

                    {/* Achievements Mini Strip */}
                    <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 items-center text-gray-400 text-sm">

                        <div className="text-left">
                            🏆 State Level Champions
                        </div>

                        <div className="text-center">
                            🥇 National Gold Winner
                        </div>

                        <div className="text-right">
                            🌍 International Participation 2026
                        </div>

                    </div>

                </motion.div>

                {/* RIGHT IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >
                    <img
                        src="/images/hero.png"
                        alt="Robotics Training"
                        className="w-full max-w-xl h-[400px] object-cover rounded-3xl shadow-2xl drop-shadow-[0_0_80px_rgba(59,130,246,0.6)]"
                    />
                </motion.div>

            </div>
            
        </section>
    );
}