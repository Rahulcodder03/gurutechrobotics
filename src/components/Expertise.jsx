import { useState } from "react";

export default function Expertise() {

  const services = [
    "Humanoid Robot",
    "AI and Robotics Lab",
    "UI /UX and webdesging",
    "Custom robotics",
    "Drone & Aeromodelling",
    "3D Design & Printing – Working",
  ];

  const [active, setActive] = useState(2);

  return (
    <section className="bg-[#f3f3f3] py-32 px-10 relative overflow-hidden">

      {/* background star */}
      <div className="absolute left-1/3 top-20 text-[200px] text-gray-200 select-none">
        ✦
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT TEXT */}
        <div>
          <h2 className="text-6xl font-semibold leading-tight mb-12 text-black">
            Our <br /> <span className="text-blue-500">Trainings</span>
          </h2>

          <div className="space-y-6 text-xl">

            {services.map((service, i) => (
              <div
                key={i}
                onMouseEnter={() => setActive(i)}
                className={`flex items-center gap-4 cursor-pointer transition-colors duration-200
                  ${active === i ? "text-black" : "text-gray-400"}
                `}
              >
                {/* STAR ICON */}
                <span className={`text-2xl transition-colors duration-200
                  ${active === i ? "text-orange-500" : "text-gray-400"}
                `}>
                  ✦
                </span>

                {service}
              </div>
            ))}

          </div>
        </div>

        {/* RIGHT IMAGE (FIXED) */}
        <div className="relative w-[520px] h-[430px] mx-auto">
          <img
            src="/images/nijman.jpg"
            alt="expertise"
            className="w-full h-full object-cover rounded-lg shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}