import { Link } from "react-router-dom";
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp, FaInstagram } from "react-icons/fa";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* COLUMN 1 - ABOUT */}
        <div>
          <img src={logo} alt="GURUTECH Robotics Academy Indore" className="h-24 mb-4" />
          <p className="text-gray-400 text-sm leading-relaxed">
            GURUTECH Robotics Academy is a leading Robotics Training Institute 
            in Indore, MP offering Arduino, Drone & AI classes for school students.
          </p>
        </div>

        {/* COLUMN 2 - QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-cyan-400">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/portfolio" className="hover:text-white">Portfolio</Link></li>
            <li><Link to="/admissions" className="hover:text-white">Admissions</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* COLUMN 3 - COURSES */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-cyan-400">Our Courses</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Robotics Classes in Indore</li>
            <li>Arduino Training</li>
            <li>Drone & Aeromodelling</li>
            <li>AI & Automation</li>
            <li>STEM Education Programs</li>
          </ul>
        </div>

        {/* COLUMN 4 - CONTACT INFO */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-cyan-400">Contact Info</h3>
          <ul className="space-y-3 text-gray-400 text-sm">

            <li className="flex items-center gap-2">
               <a href="tel:+919131872190" className="flex items-center gap-2 hover:text-orange-500">
              <FaPhoneAlt className="text-green-400"/> +91 9131872190
            </a>
            
            </li>

            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-red-400" />
            📍 325/A ,Shagun Tower,Vijay Nagar, Indore, Madhya Pradesh, India
            </li>

            <li className="flex items-center gap-2">
              <FaWhatsapp className="text-green-500" />
              <a
                href="https://wa.me/919131872190"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </li>

            <li className="flex items-center gap-2">
              <FaInstagram className="text-pink-400" />
              <a href="https://www.instagram.com/gurutechrobotics_academy?igsh=cjBsejRjcDEwa3hr" className="hover:text-white">
                VISIT on Instagram
              </a>
            </li>

          </ul>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} GURUTECH Robotics Academy | Robotics Classes in Indore MP | All Rights Reserved
      </div>

    </footer>
  );
}