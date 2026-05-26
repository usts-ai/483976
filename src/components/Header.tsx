import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mockData";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <motion.a
              href="#accueil"
              className="flex items-center gap-2 sm:gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <div
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center font-bold text-white text-sm sm:text-lg ${
                  scrolled
                    ? "bg-gradient-to-br from-[#002D62] to-[#87CEFA]"
                    : "bg-white/20 backdrop-blur-sm"
                }`}
              >
                ECL
              </div>
              <div>
                <span
                  className={`font-bold text-sm sm:text-lg tracking-tight ${
                    scrolled ? "text-[#002D62]" : "text-white"
                  }`}
                >
                  {"\u00C9"}cole de Commerce
                </span>
                <span
                  className={`block text-[10px] sm:text-xs tracking-widest uppercase ${
                    scrolled ? "text-[#87CEFA]" : "text-[#FFD700]"
                  }`}
                >
                  de Lyon
                </span>
              </div>
            </motion.a>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                    scrolled
                      ? "text-gray-700 hover:text-[#002D62]"
                      : "text-white/90 hover:text-white"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  {link.label}
                  <motion.span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#FFD700] rounded-full"
                    initial={{ width: 0 }}
                    whileHover={{ width: "60%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <motion.a
                href="#candidature"
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  scrolled
                    ? "bg-gradient-to-r from-[#002D62] to-[#0052a3] text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
                    : "bg-white text-[#002D62] hover:bg-[#FFD700] hover:text-[#002D62]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Candidater
              </motion.a>
            </div>

            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1.5">
                <motion.span
                  className={`block w-6 h-0.5 rounded-full transition-colors ${
                    scrolled ? "bg-[#002D62]" : "bg-white"
                  }`}
                  animate={
                    mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }
                  }
                />
                <motion.span
                  className={`block w-6 h-0.5 rounded-full transition-colors ${
                    scrolled ? "bg-[#002D62]" : "bg-white"
                  }`}
                  animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                />
                <motion.span
                  className={`block w-6 h-0.5 rounded-full transition-colors ${
                    scrolled ? "bg-[#002D62]" : "bg-white"
                  }`}
                  animate={
                    mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
                  }
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#002D62] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="text-white text-2xl sm:text-3xl font-light tracking-wide hover:text-[#FFD700] transition-colors"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#candidature"
                className="mt-4 px-8 py-3 bg-[#FFD700] text-[#002D62] rounded-full font-semibold text-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => setMobileOpen(false)}
              >
                Candidater
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
