import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const campusImages = [
  {
    src: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    title: "Biblioth\u00e8que moderne",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
    title: "Amphith\u00e9\u00e2tre",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&h=400&fit=crop",
    title: "Espaces de co-working",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
    title: "Salles de cours",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=600&h=400&fit=crop",
    title: "Vie \u00e9tudiante",
    span: "col-span-1 row-span-1",
  },
];

const Campus: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="campus"
      ref={ref}
      className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#66BB6A] font-semibold text-xs sm:text-sm uppercase tracking-widest">
            Notre campus
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4 sm:mb-6">
            Un cadre d{"'"}exception
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Au c{"\u0153"}ur de Lyon, notre campus offre des infrastructures modernes
            propices {"\u00e0"} l{"'"}apprentissage et {"\u00e0"} l{"'"}{"\u00e9"}panouissement.
          </p>
        </motion.div>

        <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-4 h-[500px] lg:h-[600px]">
          {campusImages.map((img, i) => (
            <motion.div
              key={img.title}
              className={`${img.span} relative rounded-2xl overflow-hidden group cursor-pointer`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <motion.div
                className="absolute bottom-4 left-4 text-white font-semibold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                initial={false}
              >
                {img.title}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden grid grid-cols-1 gap-4">
          {campusImages.map((img, i) => (
            <motion.div
              key={img.title}
              className="relative rounded-2xl overflow-hidden h-48 sm:h-56"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white font-semibold text-sm">
                {img.title}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              ),
              title: "Campus de 12 000 m\u00B2",
              desc: "Des espaces modernes et lumineux au c\u0153ur du 2\u00E8me arrondissement de Lyon.",
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                </svg>
              ),
              title: "Ouverture internationale",
              desc: "Des partenariats avec plus de 80 universit\u00E9s dans 40 pays.",
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" />
                  <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
              ),
              title: "Vie associative riche",
              desc: "Plus de 30 associations \u00E9tudiantes pour enrichir votre parcours.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="flex items-start gap-4 p-4 sm:p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              whileHover={{ y: -4 }}
            >
              <div className="text-[#87CEFA] flex-shrink-0">{item.icon}</div>
              <div>
                <h4 className="font-bold text-[#002D62] text-sm sm:text-base mb-1">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-xs sm:text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Campus;
