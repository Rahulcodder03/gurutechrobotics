import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Achievements from "./pages/Achievements";
import Portfolio from "./pages/Portfolio";
import Gallery from "./pages/Gallery";
import Projects from "./pages/Projects";
import Admissions from "./pages/Admissions";
import About from "./pages/About";
import Contact from "./pages/Contact";
import WhatsappFloat from "./components/WhatsappFloat";

export default function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* ✅ FIX: Direct achievements route */}
        <Route path="/achievements" element={<Achievements />} />

        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/gallery" element={<Gallery />} />
        <Route path="/portfolio/projects" element={<Projects />} />

        <Route path="/admissions" element={<Admissions />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        

      </Routes>

      <Footer />
      <WhatsappFloat />
    </div>
  );
}