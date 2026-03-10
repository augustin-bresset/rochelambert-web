"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

// ── Gallery data (images + grid layout) ──────────────────────────────────────
const galleryImages = [
  { src: "/images/salle_des_gardes_salon.jpg",       span: false },
  { src: "/images/armure.jpg",                        span: false },
  { src: "/images/chapelle.jpg",                      span: false },
  { src: "/images/salle_gothique_palmecelle.jpg",     span: true  },
  { src: "/images/salle_helene_lestrange_statue.jpg", span: false },
  { src: "/images/fenetre_court_tour.jpg",            span: false },
  { src: "/images/salle_george_sand_global.jpg",      span: true  },
  { src: "/images/pianola.jpg",                       span: false },
  { src: "/images/salle_des_gardes_statue.jpg",       span: false },
];

const kenBurnsClasses = ["ken-burns-1", "ken-burns-2", "ken-burns-3", "ken-burns-4", "ken-burns-5"];

// ── SVG icons (no emojis) ─────────────────────────────────────────────────────
const icons = [
  <svg key="sword" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21l9-9M14.5 3l6.5 6.5-9 9L5.5 12 14.5 3z" /><path d="M3 21l2-2" />
  </svg>,
<svg key="frame" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="1" /><rect x="7" y="7" width="10" height="10" />
  </svg>,
  <svg key="column" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 4h10M7 20h10M8 4v16M16 4v16" /><path d="M6 4h12M6 20h12" />
  </svg>,
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// ── Component ─────────────────────────────────────────────────────────────────
export default function VisiteGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { t, lang } = useLang();
  const v = t.visite;
  const g = t.gallery;

  const prev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length);
  };
  const next = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % galleryImages.length);
  };

  return (
    <>
      {/* ── VISITE ────────────────────────────────────────────────────────── */}
      <section key={lang} id="visite" className="section-padding" style={{ backgroundColor: "var(--dark-2)" }}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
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

          {/* Features grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid sm:grid-cols-2 gap-5 mb-8"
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
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="p-5 border"
            style={{ borderColor: "var(--gold)", backgroundColor: "rgba(196, 151, 58, 0.05)" }}
          >
            <span className="text-xs tracking-widest uppercase px-2 py-1 inline-block mb-3" style={{ backgroundColor: "var(--gold)", color: "var(--dark)", fontFamily: "var(--font-jost)", fontWeight: 600 }}>
              {v.newBadge}
            </span>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
              <strong style={{ color: "var(--gold-light)" }}>
                {v.newText.charAt(0).toUpperCase() + v.newText.slice(1)}
              </strong>
              {v.newDesc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── GALERIE ───────────────────────────────────────────────────────── */}
      <section key={`${lang}-galerie`} id="galerie" style={{ backgroundColor: "var(--dark)", paddingBottom: "5rem" }}>
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
              {v.galleryEyebrow}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
              {v.galleryTitle}
            </h2>
            <div className="gold-divider" />
          </motion.div>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 px-1">
          {galleryImages.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className={`relative overflow-hidden cursor-pointer group ${item.span ? "col-span-2" : ""}`}
              style={{ height: item.span ? "320px" : "240px" }}
              onClick={() => setSelectedIndex(i)}
            >
              {/*
                Ken Burns wrapper: position absolute to fill parent,
                transform applied here for the pan/zoom animation.
                Inner div is relative so Image fill has a positioned parent.
              */}
              <div
                className={`absolute inset-0 ${kenBurnsClasses[i % 5]}`}
                style={{ willChange: "transform" }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={item.src}
                    alt={g.items[i].title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    loading={i < 3 ? "eager" : "lazy"}
                  />
                </div>
              </div>

              {/* Permanent gradient base */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(19,17,13,0.75) 0%, transparent 55%)" }}
              />

              {/* Hover darkening */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "linear-gradient(to top, rgba(19,17,13,0.95) 0%, rgba(19,17,13,0.45) 55%, rgba(19,17,13,0.1) 100%)" }}
              />

              {/* Text */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 pointer-events-none">
                <h3
                  className="text-base font-semibold mb-0.5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300"
                  style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}
                >
                  {g.items[i].title}
                </h3>
                <p
                  className="text-xs opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                  style={{ fontFamily: "var(--font-jost)", color: "var(--gold)" }}
                >
                  {g.items[i].subtitle}
                </p>
              </div>

              {/* Corner bracket */}
              <div
                className="absolute top-3 right-3 w-5 h-5 opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                style={{ borderTop: "1px solid var(--gold)", borderRight: "1px solid var(--gold)" }}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── LIGHTBOX ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(10, 9, 7, 0.97)" }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="relative max-w-5xl w-full"
              style={{ border: "1px solid rgba(196,151,58,0.3)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative" style={{ height: "72vh" }}>
                <Image
                  src={galleryImages[selectedIndex].src}
                  alt={g.items[selectedIndex].title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              {/* Caption bar */}
              <div className="px-6 py-4 text-center" style={{ backgroundColor: "var(--stone)" }}>
                <h3 className="text-base font-semibold" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)" }}>
                  {g.items[selectedIndex].title}
                </h3>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                  {g.items[selectedIndex].subtitle}
                </p>
              </div>
            </motion.div>

            {/* Close */}
            <button
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border text-sm transition-colors"
              style={{ borderColor: "rgba(196,151,58,0.4)", color: "var(--text-muted)" }}
              onClick={() => setSelectedIndex(null)}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(196,151,58,0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              ✕
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border text-2xl transition-colors"
              style={{ borderColor: "rgba(196,151,58,0.4)", color: "var(--text-muted)" }}
              onClick={(e) => { e.stopPropagation(); prev(); }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(196,151,58,0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              ‹
            </button>

            {/* Next */}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border text-2xl transition-colors"
              style={{ borderColor: "rgba(196,151,58,0.4)", color: "var(--text-muted)" }}
              onClick={(e) => { e.stopPropagation(); next(); }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(196,151,58,0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              ›
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs tracking-widest" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
              {selectedIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
