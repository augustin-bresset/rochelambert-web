"use client";

import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";

export default function Partenaires() {
  const { t, lang } = useLang();
  const p = t.partenaires;

  return (
    <section key={lang} id="partenaires" className="section-padding" style={{ backgroundColor: "var(--dark)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
            {p.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
            {p.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {p.items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-6 border flex flex-col"
              style={{ backgroundColor: "rgba(28, 25, 18, 0.8)", borderColor: "rgba(196, 151, 58, 0.15)" }}
            >
              <span
                className="text-xs tracking-widest uppercase mb-3 self-start px-2 py-1"
                style={{ backgroundColor: "rgba(196, 151, 58, 0.1)", color: "var(--gold)", fontFamily: "var(--font-jost)", border: "1px solid rgba(196, 151, 58, 0.2)" }}
              >
                {item.type}
              </span>

              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
                {item.name}
              </h3>

              <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
                {item.desc}
              </p>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-xs tracking-wider uppercase transition-colors duration-300 flex items-center gap-1"
                  style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold-light)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                >
                  {p.visitSite}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
