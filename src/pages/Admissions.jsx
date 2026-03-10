import { useState } from "react";
import { motion } from "framer-motion";

export default function Admissions() {

  const [formData, setFormData] = useState({
    name: "",
    fathername: "",
    age: "",
    phone: "",
    email: "",
    course: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const message = `
🎓 *New Admission Form*

👦 Name: ${formData.name}
🎂 Age: ${formData.age}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}
📘 Course: ${formData.course}
`;

  const phoneNumber = "919111423264"; // apna WhatsApp number (91 + number)

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
};

  return (
    <>
      {/* HERO */}
      <section className="bg-[#0F172A] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Admissions <span className="text-cyan-400">Open Now 🚀</span>
        </h1>
      </section>

      {/* FORM SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Enroll <span className="text-blue-600">Now</span>
          </h2>

          {success && (
            <div className="bg-green-100 text-green-700 p-4 rounded-lg text-center mb-6">
              Application Submitted Successfully ✅
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Student Name"
              className="w-full border border-gray-300 p-4 rounded-lg"
              required
            />
             <input
              type="text"
              name="Father Name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Father Name"
              className="w-full border border-gray-300 p-4 rounded-lg"
              required
            />

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Student Class"
              className="w-full border border-gray-300 p-4 rounded-lg"
              required
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Parent Contact Number"
              className="w-full border border-gray-300 p-4 rounded-lg"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border border-gray-300 p-4 rounded-lg"
              required
            />

            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-lg"
              required
            >
              <option value="">Select Course</option>
              <option>Beginner Robotics</option>
              <option>Arduino & Sensors</option>
              <option>Drone & Aeromodelling</option>
              <option>AI & Automation</option>
            </select>

           <button
  type="button"
  onClick={() => {
    const message = `
🎓 *New Admission Inquiry*

👦 Name: ${formData.name}
🎂 Class: ${formData.age}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}
📘 Course: ${formData.course}
`;

    const phoneNumber = "919111423264"; // 91 + number
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }}
  className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-lg font-semibold transition duration-300 flex items-center justify-center gap-2"
>
  💬 Apply via WhatsApp
</button>

          </form>
        </div>
      </section>
    </>
  );
}