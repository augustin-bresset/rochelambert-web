"use client";

import { motion, type Variants } from "framer-motion";
import { useLang } from "@/context/LangContext";

const IconClock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </svg>
);

const IconTicket = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 9a1 1 0 011-1h18a1 1 0 011 1v2a2 2 0 000 4v2a1 1 0 01-1 1H3a1 1 0 01-1-1v-2a2 2 0 000-4V9z" />
  </svg>
);

const IconWarning = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "1px" }}>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Informations() {
  const { t, lang } = useLang();
  const info = t.informations;

  return (
    <section key={lang} id="informations" className="section-padding" style={{ backgroundColor: "var(--stone)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
            {info.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}>
            {info.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Horaires */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="p-8 border"
            style={{ backgroundColor: "rgba(19, 17, 13, 0.6)", borderColor: "rgba(196, 151, 58, 0.2)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: "rgba(196, 151, 58, 0.1)", color: "var(--gold)" }}>
                <IconClock />
              </div>
              <h3 className="text-xl font-bold" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)" }}>
                {info.scheduleTitle}
              </h3>
            </div>

            <div className="mb-6">
              <div className="text-xs tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: "var(--gold-light)", fontFamily: "var(--font-jost)", borderColor: "rgba(196, 151, 58, 0.2)" }}>
                {info.summerPeriod}
              </div>
              <p className="text-sm mb-2" style={{ color: "var(--text)", fontFamily: "var(--font-jost)" }}>
                <strong style={{ color: "var(--parchment)" }}>{info.summerDays}</strong>
              </p>
              <div className="flex gap-2 flex-wrap">
                {["14h", "15h", "16h", "17h"].map((h) => (
                  <span key={h} className="px-3 py-1 text-sm border" style={{ borderColor: "rgba(196, 151, 58, 0.3)", color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: "var(--gold-light)", fontFamily: "var(--font-jost)", borderColor: "rgba(196, 151, 58, 0.2)" }}>
                {info.winterPeriod}
              </div>
              <p className="text-sm mb-2" style={{ color: "var(--text)", fontFamily: "var(--font-jost)" }}>
                <strong style={{ color: "var(--parchment)" }}>{info.winterDays}</strong>
              </p>
              <div className="flex gap-2 flex-wrap">
                {["14h", "15h", "16h"].map((h) => (
                  <span key={h} className="px-3 py-1 text-sm border" style={{ borderColor: "rgba(196, 151, 58, 0.3)", color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Tarifs */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.15 }}
            className="p-8 border"
            style={{ backgroundColor: "rgba(19, 17, 13, 0.6)", borderColor: "rgba(196, 151, 58, 0.2)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: "rgba(196, 151, 58, 0.1)", color: "var(--gold)" }}>
                <IconTicket />
              </div>
              <h3 className="text-xl font-bold" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)" }}>
                {info.pricesTitle}
              </h3>
            </div>

            <div className="space-y-0">
              {info.tarifs.map((row, i) => (
                <div
                  key={row.cat}
                  className="flex justify-between items-center py-3"
                  style={{ borderBottom: i < info.tarifs.length - 1 ? "1px solid rgba(196, 151, 58, 0.1)" : "none" }}
                >
                  <span className="text-sm" style={{ color: "var(--text)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
                    {row.cat}
                  </span>
                  <span className="text-base font-semibold" style={{ fontFamily: "var(--font-playfair-display)", color: !row.price.includes("€") ? "var(--gold-light)" : "var(--gold)" }}>
                    {row.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-3 border flex items-start gap-2" style={{ borderColor: "rgba(196, 151, 58, 0.3)", backgroundColor: "rgba(196, 151, 58, 0.05)", color: "var(--gold-dim)" }}>
              <IconWarning />
              <p className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                <strong style={{ color: "var(--gold-light)" }}>{info.paymentNote}</strong>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Group booking note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 p-5 border flex gap-4 items-start"
          style={{ borderColor: "rgba(196, 151, 58, 0.2)", backgroundColor: "rgba(43, 37, 25, 0.4)" }}
        >
          <div className="shrink-0 mt-0.5" style={{ color: "var(--gold)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
            {info.groupNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
