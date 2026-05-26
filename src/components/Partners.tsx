import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { partners } from "../data/mockData";

const Partners: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gray-400 font-semibold text-xs sm:text-sm uppercase tracking-widest">
            Ils nous font confiance
          </span>
        </motion.div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-8 sm:gap-16"
            animate={{ x: [0, -1200] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...partners, ...partners, ...partners].map((partner, i) => (
              <div
                key={`${partner}-${i}`}
                className="flex-shrink-0 flex items-center justify-center h-12 sm:h-16 px-6 sm:px-8 bg-white rounded-xl shadow-sm"
              >
                <span className="text-gray-400 font-bold text-sm sm:text-lg whitespace-nowrap tracking-wide">
                  {partner}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
