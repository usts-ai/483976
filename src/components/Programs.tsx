import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { programs } from "../data/mockData";

const Programs: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="programmes" ref={ref} className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#87CEFA]/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#87CEFA] font-semibold text-xs sm:text-sm uppercase tracking-widest">
            Nos formations
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4 sm:mb-6">
            Des programmes d{"'"}excellence
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Choisissez parmi nos formations reconnues pour construire votre parcours professionnel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <motion.img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#FFD700] text-[#002D62] px-2 sm:px-3 py-1 rounded-full text-xs font-bold">
                  {program.level}
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-bold text-[#002D62] mb-2 group-hover:text-[#87CEFA] transition-colors">
                  {program.title}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                  {program.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{program.duration}</span>
                  <motion.span
                    className="text-[#002D62] text-xs sm:text-sm font-semibold cursor-pointer flex items-center gap-1"
                    whileHover={{ x: 5 }}
                  >
                    En savoir plus
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
