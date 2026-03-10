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
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";



export default function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/achievements" element={<Achievements />} />
        <Route path="/portfolio/gallery" element={<Gallery />} />
        <Route path="/portfolio/projects" element={<Projects />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>

      <Footer />
      <WhatsappFloat />
    </div>
  );
}