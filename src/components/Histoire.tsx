"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Histoire() {
  const { t, lang } = useLang();
  const h = t.histoire;
  return (
    <section key={lang} id="histoire" className="section-padding" style={{ backgroundColor: "var(--dark-2)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
            {h.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
            {h.title}
          </h2>
          <div className="gold-divider" />
          <p className="mt-4 max-w-xl mx-auto text-base md:text-lg" style={{ fontFamily: "var(--font-cormorant-garamond)", color: "var(--text-muted)", fontStyle: "italic" }}>
            {h.lead}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: text + timeline */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="text-base md:text-lg leading-relaxed mb-12"
              style={{ color: "var(--text)", fontFamily: "var(--font-jost)", fontWeight: 300 }}
            >
              {h.intro}
            </motion.p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
              className="relative"
            >
              <div
                className="absolute left-[5.5rem] top-0 bottom-0 w-px"
                style={{ background: "linear-gradient(to bottom, transparent, var(--gold), transparent)" }}
              />
              {h.timeline.map((event, i) => (
                <motion.div key={i} variants={itemVariants} className="flex gap-6 mb-8 relative">
                  <div className="w-20 text-right shrink-0 pt-0.5" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)", fontSize: "0.8rem", fontWeight: 700 }}>
                    {event.year}
                  </div>
                  <div className="relative shrink-0 flex items-start justify-center w-4">
                    <div className="w-3 h-3 rounded-full mt-1 border-2" style={{ borderColor: "var(--gold)", backgroundColor: "var(--dark-2)" }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold mb-1" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
                      {event.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
                      {event.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: sticky image + postcard */}
          <div className="lg:sticky lg:top-24 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative overflow-hidden"
              style={{ border: "1px solid rgba(196, 151, 58, 0.2)" }}
            >
              <div className="relative h-80 md:h-96 overflow-hidden">
                <Image src="/images/rochelambert-image-1.jpg" alt="Vue du Château de la Rochelambert" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="px-4 py-3" style={{ backgroundColor: "rgba(28, 25, 18, 0.9)" }}>
                <p className="text-xs tracking-widest uppercase" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                  {h.imgCaption}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40, rotate: -1 }}
              whileInView={{ opacity: 1, x: 0, rotate: -1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="relative overflow-hidden p-2"
              style={{ backgroundColor: "var(--parchment)", border: "1px solid rgba(196, 151, 58, 0.4)", boxShadow: "4px 4px 20px rgba(0,0,0,0.4)" }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image src="/images/rochelambert-old-postal.jpg" alt="Carte postale ancienne" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="p-3">
                <p className="text-xs text-center italic" style={{ fontFamily: "var(--font-cormorant-garamond)", color: "var(--stone)" }}>
                  {h.postalCaption}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
