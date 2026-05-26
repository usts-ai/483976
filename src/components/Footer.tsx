import React from "react";
import { motion } from "framer-motion";

const footerLinks = [
  {
    title: "Formation",
    links: ["Bachelor", "Master Grande \u00C9cole", "MBA", "MSc", "Formation continue"],
  },
  {
    title: "\u00C9cole",
    links: ["Notre histoire", "Gouvernance", "Accr\u00E9ditations", "Classements", "RSE"],
  },
  {
    title: "Vie \u00E9tudiante",
    links: ["Associations", "International", "Logement", "Sport", "Alumni"],
  },
  {
    title: "Pratique",
    links: ["Admissions", "Financement", "FAQ", "Contact", "Plan du site"],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a1628] text-white pt-12 sm:pt-16 pb-6 sm:pb-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#002D62]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#87CEFA]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 mb-10 sm:mb-12">
          <div className="col-span-2 md:col-span-1 mb-4 md:mb-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-[#87CEFA] to-[#002D62] flex items-center justify-center text-white font-bold text-sm sm:text-base">
                ECL
              </div>
              <div>
                <span className="font-bold text-sm sm:text-base text-white">
                  {"\u00C9"}cole de Commerce
                </span>
                <span className="block text-[10px] sm:text-xs text-[#87CEFA] tracking-wider">
                  de Lyon
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
              Former les leaders responsables de demain, ouverts sur le monde et
              connect{"\u00e9"}s aux r{"\u00e9"}alit{"\u00e9"}s de l{"'"}entreprise.
            </p>
            <div className="flex gap-3">
              {[
                {
                  name: "LinkedIn",
                  path: "M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z",
                },
                {
                  name: "Twitter",
                  path: "M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.93.07 4.28 4.28 0 004 2.98 8.521 8.521 0 01-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z",
                },
                {
                  name: "Instagram",
                  path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={`#${social.name.toLowerCase()}`}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#87CEFA] transition-colors duration-300"
                  whileHover={{ scale: 1.15, y: -2 }}
                  aria-label={social.name}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d={social.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-xs sm:text-sm text-white mb-3 sm:mb-4 uppercase tracking-wider">
                {col.title}
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-gray-400 hover:text-[#87CEFA] text-xs sm:text-sm transition-colors duration-300"
                      whileHover={{ x: 3 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            &copy; 2026 {"\u00C9"}cole de Commerce de Lyon. Tous droits r{"\u00e9"}serv{"\u00e9"}s.
          </p>
          <div className="flex gap-4 sm:gap-6 text-gray-500 text-xs">
            <a href="#mentions" className="hover:text-[#87CEFA] transition-colors">
              Mentions l{"\u00e9"}gales
            </a>
            <a href="#confidentialite" className="hover:text-[#87CEFA] transition-colors">
              Politique de confidentialit{"\u00e9"}
            </a>
            <a href="#cookies" className="hover:text-[#87CEFA] transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
