"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LangContext";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 60; // ~1s at 60fps
    const increment = target / totalFrames;

    const tick = () => {
      frame++;
      const next = Math.min(Math.ceil(increment * frame), target);
      setDisplay(next);
      if (next < target) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const { t, lang } = useLang();

  return (
    <section
      key={lang}
      className="py-10 px-6"
      style={{
        backgroundColor: "var(--stone)",
        borderTop: "1px solid rgba(196, 151, 58, 0.2)",
        borderBottom: "1px solid rgba(196, 151, 58, 0.2)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {t.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-3xl md:text-4xl font-bold mb-1"
                style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)" }}
              >
                {stat.animated ? (
                  <AnimatedNumber target={parseInt(stat.value)} />
                ) : (
                  stat.value
                )}
              </div>
              <div
                className="text-xs tracking-widest uppercase"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", letterSpacing: "0.12em" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
