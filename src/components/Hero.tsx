"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Background with Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="ken-burns-hero absolute inset-0" style={{ willChange: "transform" }}>
          <Image
            src="/images/rochelambert-image-2.jpg"
            alt="Château de la Rochelambert"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(19,17,13,0.3) 0%, rgba(19,17,13,0.1) 40%, rgba(19,17,13,0.6) 80%, rgba(19,17,13,0.95) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 30%, rgba(19,17,13,0.5) 100%)" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <span className="h-px w-12" style={{ backgroundColor: "var(--gold)" }} />
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
            {h.location}
          </span>
          <span className="h-px w-12" style={{ backgroundColor: "var(--gold)" }} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)", textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          Château de la
          <br />
          <span style={{ color: "var(--gold-light)" }}>Rochelambert</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl md:text-2xl italic mb-10"
          style={{ fontFamily: "var(--font-cormorant-garamond)", color: "var(--text)", fontWeight: 300 }}
        >
          {h.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#visite"
            className="px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
            style={{ backgroundColor: "var(--gold)", color: "var(--dark)", fontFamily: "var(--font-jost)", letterSpacing: "0.15em" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold-light)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold)")}
          >
            {h.cta1}
          </a>
          <a
            href="#histoire"
            className="px-8 py-4 text-sm tracking-widest uppercase font-medium border transition-all duration-300"
            style={{ borderColor: "rgba(196, 151, 58, 0.6)", color: "var(--parchment)", fontFamily: "var(--font-jost)", letterSpacing: "0.15em" }}
            onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.backgroundColor = "rgba(196, 151, 58, 0.15)"; el.style.borderColor = "var(--gold)"; }}
            onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.backgroundColor = "transparent"; el.style.borderColor = "rgba(196, 151, 58, 0.6)"; }}
          >
            {h.cta2}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
            {h.scroll}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8"
            style={{ backgroundColor: "var(--gold)" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
