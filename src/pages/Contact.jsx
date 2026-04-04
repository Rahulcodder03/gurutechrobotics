import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0F172A] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Contact <span className="text-cyan-400">Us</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have questions? Get in touch with GURUTECH Robotics Academy today.
        </p>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">

          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <FaPhoneAlt className="text-3xl text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Call Us</h3>
            <a href="tel:+919131872190" className="flex items-center gap-20 hover:text-orange-500">
              <FaPhoneAlt className="text-green-400" /> +91 9131872190
            </a>

          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <a href="mailto:errahulrobotics@gmail.com">
              <FaEnvelope className="text-3xl text-cyan-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-600">errahulrobotics@gmail.com</p>
            </a>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <FaMapMarkerAlt className="text-3xl text-purple-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Location</h3>
            <p className="text-gray-600"> 📍 325/A ,Shagun Tower,Vijay Nagar, Indore, Madhya Pradesh, India</p>
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Send a <span className="text-blue-600">Message</span>
          </h2>

          <ContactForm />

        </div>
      </section>



      {/* WHATSAPP CTA */}
      <section className="bg-gradient-to-r from-green-500 to-emerald-500 py-20 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">
          Need Quick Help?
        </h2>
        <a
          href="https://wa.me/919111423264"
          target="_blank"
          rel="noreferrer"
          className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300 inline-flex items-center gap-2"
        >
          <FaWhatsapp /> Chat on WhatsApp
        </a>
      </section>
    </>
  );
}

/* ============================= */
/* CONTACT FORM COMPONENT */
/* ============================= */

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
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

    const whatsappMessage = `
📩 *New Enquiry – GURUTECH Robotics Academy*

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📱 Phone: ${formData.phone}
📝 Message: ${formData.message}
    `;

    const whatsappURL = `https://wa.me/919111423264?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">

        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Your Name"
          required
          onChange={handleChange}
          className="w-full border border-gray-300 p-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="Your Email"
          onChange={handleChange}
          className="w-full border border-gray-300 p-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          placeholder="Phone Number"
          required
          onChange={handleChange}
          className="w-full border border-gray-300 p-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <textarea
          name="message"
          value={formData.message}
          placeholder="Your Message"
          rows="4"
          onChange={handleChange}
          className="w-full border border-gray-300 p-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-lg font-semibold transition duration-300 shadow-lg"
        >
          Send via WhatsApp
        </button>

      </form>

      {/* SUCCESS POPUP */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 right-6 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl z-50"
          >
            ✅ Message Sent Successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}