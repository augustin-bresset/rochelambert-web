"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

// SVG icons — no emojis
const icons = [
  // Sword / armour
  <svg key="sword" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21l9-9M14.5 3l6.5 6.5-9 9L5.5 12 14.5 3z" />
    <path d="M3 21l2-2" />
  </svg>,
  // Tower / castle
  <svg key="tower" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="10" width="18" height="11" rx="0" />
    <path d="M3 10V6h2V3h2v3h2V3h2v3h2V3h2v3h2v4" />
    <path d="M9 21v-5h6v5" />
  </svg>,
  // Frame / painting
  <svg key="frame" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <rect x="7" y="7" width="10" height="10" rx="0" />
  </svg>,
  // Column / sculpture
  <svg key="column" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 4h10M7 20h10M8 4v16M16 4v16" />
    <path d="M6 4h12M6 20h12" />
  </svg>,
];

const visitImages = [
  { src: "/images/salle_des_gardes_salon.jpg", alt: "Salle des gardes" },
  { src: "/images/armure.jpg",                  alt: "Armures médiévales" },
  { src: "/images/chapelle.jpg",                alt: "La chapelle" },
  { src: "/images/salle_gothique_palmecelle.jpg", alt: "Christ des Rameaux" },
];

const kenBurnsClasses = ["ken-burns-1", "ken-burns-2", "ken-burns-3", "ken-burns-4"];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Visite() {
  const { t } = useLang();
  const v = t.visite;

  return (
    <section id="visite" className="section-padding" style={{ backgroundColor: "var(--dark-2)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
            {v.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
            {v.title}
          </h2>
          <div className="gold-divider" />
          <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg" style={{ fontFamily: "var(--font-cormorant-garamond)", color: "var(--text-muted)", fontStyle: "italic" }}>
            {v.lead}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Features */}
          <div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-6 mb-10"
            >
              {v.features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="flex gap-5 p-5 border transition-all duration-300"
                  style={{ borderColor: "rgba(196, 151, 58, 0.15)", backgroundColor: "rgba(43, 37, 25, 0.4)" }}
                  whileHover={{ borderColor: "rgba(196, 151, 58, 0.4)", backgroundColor: "rgba(43, 37, 25, 0.7)" }}
                >
                  <div
                    className="shrink-0 w-12 h-12 flex items-center justify-center"
                    style={{ backgroundColor: "rgba(196, 151, 58, 0.08)", color: "var(--gold)", border: "1px solid rgba(196, 151, 58, 0.2)" }}
                  >
                    {icons[i]}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-1" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
                      {feature.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Nouveauté */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className="p-5 border"
              style={{ borderColor: "var(--gold)", backgroundColor: "rgba(196, 151, 58, 0.05)" }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="text-xs tracking-widest uppercase px-2 py-1"
                  style={{ backgroundColor: "var(--gold)", color: "var(--dark)", fontFamily: "var(--font-jost)", fontWeight: 600 }}
                >
                  {v.newBadge}
                </span>
              </div>
              <p className="text-base" style={{ color: "var(--text)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
                <strong style={{ color: "var(--gold-light)" }}>{v.newText.charAt(0).toUpperCase() + v.newText.slice(1)}</strong>
                {v.newDesc}
              </p>
            </motion.div>
          </div>

          {/* Mini mosaic */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
            className="grid grid-cols-2 gap-3"
          >
            {visitImages.map((img, i) => (
              <motion.div
                key={img.src}
                className="relative overflow-hidden"
                style={{ height: "180px" }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className={`absolute inset-0 ${kenBurnsClasses[i]}`} style={{ willChange: "transform" }}>
                  <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" loading="lazy" />
                </div>
                <div className="absolute inset-0 opacity-30" style={{ background: "linear-gradient(to top, var(--dark) 0%, transparent 60%)" }} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
