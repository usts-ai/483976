import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const CallToAction: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-16 sm:py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #002D62 0%, #001a3d 50%, #002D62 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Pr{"\u00ea"}t {"\u00e0"} construire
            <br />
            <span className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] bg-clip-text text-transparent">
              votre avenir ?
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10">
            Rejoignez une communaut{"\u00e9"} de leaders ambitieux et lancez votre carri{"\u00e8"}re
            avec l{"'"}une des meilleures {"\u00e9"}coles de commerce de France.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <motion.a
              href="#candidature"
              className="px-8 sm:px-10 py-3 sm:py-4 bg-[#FFD700] text-[#002D62] rounded-full font-bold text-base sm:text-lg shadow-xl shadow-yellow-500/25 hover:shadow-yellow-500/40 transition-shadow"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              D{"\u00e9"}poser ma candidature
            </motion.a>
            <motion.a
              href="#contact"
              className="px-8 sm:px-10 py-3 sm:py-4 border-2 border-white/30 text-white rounded-full font-semibold text-base sm:text-lg hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              T{"\u00e9"}l{"\u00e9"}charger la brochure
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
