"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

export default function GeorgeSand() {
  const { t, lang } = useLang();
  const gs = t.georgeSand;

  return (
    <section key={lang} id="george-sand" className="relative py-24 md:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image src="/images/salle_george_sand_mirroir.jpg" alt="Chambre George Sand" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(19,17,13,0.92) 0%, rgba(19,17,13,0.75) 50%, rgba(19,17,13,0.88) 100%)" }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          {/* Ornament */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, var(--gold))" }} />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L13.5 8.5L20 7L15.5 12L20 17L13.5 15.5L12 22L10.5 15.5L4 17L8.5 12L4 7L10.5 8.5L12 2Z" fill="var(--gold)" opacity="0.8" />
            </svg>
            <span className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, var(--gold))" }} />
          </div>

          <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
            {gs.eyebrow}
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
            George Sand
          </h2>

          <p className="text-lg md:text-xl mb-10" style={{ fontFamily: "var(--font-cormorant-garamond)", color: "var(--text-muted)", fontStyle: "italic" }}>
            1804 – 1876
          </p>

          <blockquote className="relative mb-10">
            <span
              className="absolute -top-8 -left-4 text-7xl leading-none opacity-20"
              style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)" }}
            >
              &ldquo;
            </span>
            <p className="text-xl md:text-2xl leading-relaxed italic" style={{ fontFamily: "var(--font-cormorant-garamond)", color: "var(--text)", fontWeight: 300 }}>
              {gs.quote}
            </p>
          </blockquote>

          <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
            {gs.body.replace(gs.century, "")}
            <strong style={{ color: "var(--gold)" }}>{gs.century}</strong>
            {"."}
          </p>

          <div className="gold-divider mt-10" />
        </motion.div>
      </div>
    </section>
  );
}
