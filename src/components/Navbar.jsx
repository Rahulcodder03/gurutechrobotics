import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* LOGO */}
      <div className="fixed top-0 left-3 md:left-16 z-50 flex items-center gap-2">
        <img
          src={logo}
          alt="Gurutech Logo"
          className="h-20 md:h-30 w-auto"
        />
      </div>

      {/* RIGHT NAV */}
      <div className="fixed top-5 right-3 md:right-26 z-50">

        {/* DESKTOP NAV */}
        <div
          className={`
            hidden md:flex items-center bg-white rounded-2xl shadow-2xl
            transition-all duration-500 ease-in-out
            ${open ? "px-6 py-3 gap-6" : "px-5 py-3 gap-4"}
          `}
        >
          {!open ? (
            <>
              <button
                onClick={() => setOpen(true)}
                className="text-black text-xl"
              >
                ☰
              </button>

              <Link
                to="/contact"
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition"
              >
                Academy
              </Link>
            </>
          ) : (
            <>
              <NavItem to="/" label="HOME" />
              <NavItem to="/portfolio" label="PORTFOLIO" />
              <NavItem to="/admissions" label="ADMISSIONS" />
              <NavItem to="/about" label="ABOUT" />
              <NavItem to="/contact" label="CONTACT" />

              <button
                onClick={() => setOpen(false)}
                className="text-black text-xl"
              >
                ✕
              </button>

              <Link
                to="/contact"
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition"
              >
                Academy
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU ICON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          {open ? "✕" : "☰"}
        </button>

        {/* MOBILE SLIDE DOWN MENU */}
        <div
          className={`
            md:hidden absolute right-0 mt-6 w-56
            bg-black/95 backdrop-blur-lg text-white
            rounded-2xl shadow-2xl overflow-hidden
            transition-all duration-500 ease-in-out
            ${open ? "max-h-96 opacity-100 p-6" : "max-h-0 opacity-0 p-0"}
          `}
        >
          <div className="flex flex-col gap-4 font-medium text-sm">
            <MobileItem to="/" label="HOME" close={() => setOpen(false)} />
            <MobileItem to="/portfolio" label="PORTFOLIO" close={() => setOpen(false)} />
            <MobileItem to="/admissions" label="ADMISSIONS" close={() => setOpen(false)} />
            <MobileItem to="/about" label="ABOUT" close={() => setOpen(false)} />
            <MobileItem to="/contact" label="CONTACT" close={() => setOpen(false)} />
          </div>
        </div>

      </div>
    </>
  );
}

/* DESKTOP NAV ITEM */
function NavItem({ to, label }) {
  return (
    <Link
      to={to}
      className="relative group text-black font-medium text-sm"
    >
      {label}
      <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
    </Link>
  );
}

/* MOBILE NAV ITEM */
function MobileItem({ to, label, close }) {
  return (
    <Link
      to={to}
      onClick={close}
      className="block w-full py-3 px-2 text-left font-medium tracking-wide hover:text-blue-400 transition duration-300"
    >
      {label}
      <span className="block mt-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );
}