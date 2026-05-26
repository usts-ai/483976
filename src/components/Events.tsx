import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { events } from "../data/mockData";

const typeColors: Record<string, string> = {
  Campus: "bg-[#66BB6A] text-white",
  "Conf\u00e9rence": "bg-[#87CEFA] text-[#002D62]",
  "\u00c9v\u00e9nement": "bg-[#FFD700] text-[#002D62]",
};

const Events: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="evenements"
      ref={ref}
      className="py-16 sm:py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#FFD700] font-semibold text-xs sm:text-sm uppercase tracking-widest">
            Agenda
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4 sm:mb-6">
            Prochains {"\u00e9"}v{"\u00e9"}nements
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Participez {"\u00e0"} nos {"\u00e9"}v{"\u00e9"}nements pour d{"\u00e9"}couvrir l{"'"}ECL de l{"'"}int{"\u00e9"}rieur.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-[#87CEFA]/50 transition-all duration-500 overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#87CEFA]/10 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    typeColors[event.type] || "bg-gray-200 text-gray-700"
                  }`}
                >
                  {event.type}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#002D62] mb-2 group-hover:text-[#87CEFA] transition-colors">
                {event.title}
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm mb-4 leading-relaxed">
                {event.description}
              </p>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2 text-gray-400">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span className="text-xs sm:text-sm">{event.date}</span>
                </div>
                <motion.span
                  className="text-[#002D62] text-xs sm:text-sm font-semibold cursor-pointer"
                  whileHover={{ x: 3 }}
                >
                  S{"'"}inscrire →
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
