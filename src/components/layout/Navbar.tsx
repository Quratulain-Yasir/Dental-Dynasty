"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", target: "home" },
  { label: "Services", target: "services" },
  { label: "About", target: "about" },
  { label: "Testimonials", target: "testimonials" },
  { label: "Locations", target: "locations" }, 
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll for navbar shadow + active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "services", "about", "testimonials", "locations", "booking", "contact"];
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleSmoothScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
      window.history.pushState(null, "", window.location.pathname);
    }
    setMenuOpen(false);
  };

  const handleBookNow = () => {
    handleSmoothScroll("booking");
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">

          {/* LOGO */}
          <button
            onClick={() => handleSmoothScroll("home")}
            className="flex flex-col leading-tight text-left cursor-pointer group"
          >
            <span className="text-[#1B4F72] font-bold text-base sm:text-lg tracking-tight group-hover:text-[#2E86C1] transition-colors">
              Dynasty Dental
            </span>
            <span className="text-[#2E86C1] text-[10px] sm:text-xs tracking-[0.2em] uppercase font-medium">
              Solutions
            </span>
          </button>

          {/* DESKTOP LINKS */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleSmoothScroll(link.target)}
                  className={`text-sm font-medium transition-colors cursor-pointer py-2 relative ${
                    activeSection === link.target
                      ? "text-[#2E86C1]"
                      : "text-[#1A1A2E] hover:text-[#2E86C1]"
                  }`}
                >
                  {link.label}
                  {activeSection === link.target && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-[#2E86C1] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* BOOK APPOINTMENT BTN — Desktop */}
          <div className="hidden lg:block">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleBookNow}
              className="bg-[#1B4F72] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#2E86C1] transition-colors duration-200 cursor-pointer shadow-md hover:shadow-lg"
            >
              Book Appointment
            </motion.button>
          </div>

          {/* MOBILE HAMBURGER */}
          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute w-6 h-0.5 bg-[#1B4F72] rounded-full"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="absolute w-6 h-0.5 bg-[#1B4F72] rounded-full"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute w-6 h-0.5 bg-[#1B4F72] rounded-full"
            />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl flex flex-col"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div className="flex flex-col leading-tight">
                  <span className="text-[#1B4F72] font-bold text-base">Dynasty Dental</span>
                  <span className="text-[#2E86C1] text-[10px] tracking-widest uppercase">Solutions</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#1B4F72] transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Menu Links */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <ul className="flex flex-col gap-1">
                  {navLinks.map((link, i) => (
                    <motion.li
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                      key={link.label}
                    >
                      <button
                        onClick={() => handleSmoothScroll(link.target)}
                        className={`block w-full text-left py-3 text-base font-medium transition-colors cursor-pointer ${
                          activeSection === link.target
                            ? "text-[#2E86C1]"
                            : "text-[#1A1A2E] hover:text-[#2E86C1]"
                        }`}
                      >
                        {link.label}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Menu Footer */}
              <div className="px-6 py-5 border-t border-gray-100">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleBookNow}
                  className="w-full bg-[#1B4F72] text-white text-sm font-semibold px-5 py-3.5 rounded-xl hover:bg-[#2E86C1] transition-colors duration-200 cursor-pointer shadow-md"
                >
                  Book Appointment
                </motion.button>
                <p className="text-center text-gray-400 text-xs mt-3">
                  Open 24/7 · Faisalabad
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}