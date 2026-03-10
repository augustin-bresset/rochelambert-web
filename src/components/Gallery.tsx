"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

const galleryImages = [
  { src: "/images/salle_des_gardes_salon.jpg",      span: false },
  { src: "/images/armure.jpg",                       span: false },
  { src: "/images/chapelle.jpg",                     span: false },
  { src: "/images/salle_gothique_palmecelle.jpg",    span: true  },
  { src: "/images/salle_helene_lestrange_statue.jpg",span: false },
  { src: "/images/fenetre_court_tour.jpg",           span: false },
  { src: "/images/salle_george_sand_global.jpg",     span: true  },
  { src: "/images/pianola.jpg",                      span: false },
  { src: "/images/salle_des_gardes_statue.jpg",      span: false },
];

const kenBurnsClasses = ["ken-burns-1", "ken-burns-2", "ken-burns-3", "ken-burns-4", "ken-burns-5"];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { t } = useLang();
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
    <section id="galerie" className="section-padding" style={{ backgroundColor: "var(--dark)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
            {g.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
            {g.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>
      </div>

      {/* Mosaic grid (full-width, no container padding) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-3 px-4 md:px-6 max-w-7xl mx-auto"
      >
        {galleryImages.map((item, i) => (
          <motion.div
            key={item.src}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: i * 0.07 }}
            className={`relative overflow-hidden cursor-pointer group ${item.span ? "col-span-2" : ""}`}
            style={{ height: item.span ? "300px" : "220px" }}
            onClick={() => setSelectedIndex(i)}
          >
            <div className={`absolute inset-0 ${kenBurnsClasses[i % 5]}`} style={{ willChange: "transform" }}>
              <Image
                src={item.src}
                alt={g.items[i].title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
                loading="lazy"
              />
            </div>

            {/* Base gradient (always visible) */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(19,17,13,0.7) 0%, transparent 60%)" }}
            />

            {/* Hover gradient */}
            <div
              className="absolute inset-0 transition-opacity duration-400 opacity-0 group-hover:opacity-100"
              style={{ background: "linear-gradient(to top, rgba(19,17,13,0.92) 0%, rgba(19,17,13,0.4) 55%, transparent 100%)" }}
            />

            {/* Text */}
            <div className="absolute inset-0 flex flex-col justify-end p-4">
              <h3
                className="text-base font-bold transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}
              >
                {g.items[i].title}
              </h3>
              <p
                className="text-xs transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                style={{ fontFamily: "var(--font-jost)", color: "var(--text-muted)" }}
              >
                {g.items[i].subtitle}
              </p>
            </div>

            {/* Corner bracket */}
            <div
              className="absolute top-3 right-3 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ borderTop: "1px solid var(--gold)", borderRight: "1px solid var(--gold)" }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(10, 9, 7, 0.97)" }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full"
              style={{ border: "1px solid rgba(196, 151, 58, 0.3)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative" style={{ height: "75vh" }}>
                <Image
                  src={galleryImages[selectedIndex].src}
                  alt={g.items[selectedIndex].title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <div className="px-6 py-4 text-center" style={{ backgroundColor: "var(--stone)" }}>
                <h3 className="text-lg font-semibold" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)" }}>
                  {g.items[selectedIndex].title}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                  {g.items[selectedIndex].subtitle}
                </p>
              </div>
            </motion.div>

            <button
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center border transition-colors"
              style={{ borderColor: "rgba(196, 151, 58, 0.4)", color: "var(--text-muted)" }}
              onClick={() => setSelectedIndex(null)}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(196, 151, 58, 0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              ✕
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border transition-colors text-xl"
              style={{ borderColor: "rgba(196, 151, 58, 0.4)", color: "var(--text-muted)" }}
              onClick={(e) => { e.stopPropagation(); prev(); }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(196, 151, 58, 0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              ‹
            </button>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border transition-colors text-xl"
              style={{ borderColor: "rgba(196, 151, 58, 0.4)", color: "var(--text-muted)" }}
              onClick={(e) => { e.stopPropagation(); next(); }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(196, 151, 58, 0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              ›
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs tracking-widest" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
              {selectedIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
