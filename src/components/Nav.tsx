"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { lang, t, toggle } = useLang();

  useEffect(() => {
    return scrollY.on("change", (y) => setScrolled(y > 60));
  }, [scrollY]);

  const links = [
    { label: t.nav.histoire,     href: "#histoire" },
    { label: t.nav.visite,       href: "#visite" },
    { label: t.nav.galerie,      href: "#galerie" },
    { label: t.nav.informations, href: "#informations" },
    { label: t.nav.contact,      href: "#contact" },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(19, 17, 13, 0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(196, 151, 58, 0.2)" : "none",
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <Image
            src="/images/chateau.svg"
            alt="Château de la Rochelambert"
            width={36}
            height={36}
            className="opacity-90 group-hover:opacity-100 transition-opacity"
            style={{ filter: "invert(70%) sepia(50%) saturate(400%) hue-rotate(5deg)" }}
          />
          <div>
            <div
              className="text-sm font-semibold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)", letterSpacing: "0.15em" }}
            >
              Château de la
            </div>
            <div
              className="text-xs tracking-widest uppercase"
              style={{ color: "var(--text-muted)", letterSpacing: "0.2em" }}
            >
              Rochelambert
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wider uppercase transition-colors duration-300"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", letterSpacing: "0.1em" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
            >
              {link.label}
            </a>
          ))}

          {/* Language toggle */}
          <button
            onClick={toggle}
            className="text-xs tracking-widest uppercase border px-3 py-1.5 transition-all duration-300"
            style={{ borderColor: "rgba(196, 151, 58, 0.35)", color: "var(--text-muted)", fontFamily: "var(--font-jost)", letterSpacing: "0.15em" }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--gold)";
              el.style.color = "var(--gold)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(196, 151, 58, 0.35)";
              el.style.color = "var(--text-muted)";
            }}
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>

          <a
            href="tel:0766831901"
            className="px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300 border"
            style={{ borderColor: "var(--gold)", color: "var(--gold)", fontFamily: "var(--font-jost)", letterSpacing: "0.12em" }}
            onMouseEnter={(e) => { const el = e.currentTarget; el.style.backgroundColor = "var(--gold)"; el.style.color = "var(--dark)"; }}
            onMouseLeave={(e) => { const el = e.currentTarget; el.style.backgroundColor = "transparent"; el.style.color = "var(--gold)"; }}
          >
            07 66 83 19 01
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className="block w-6 h-px transition-all duration-300" style={{ backgroundColor: "var(--gold)", transform: menuOpen ? "rotate(45deg) translateY(4px)" : "none" }} />
          <span className="block w-6 h-px transition-all duration-300" style={{ backgroundColor: "var(--gold)", opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-px transition-all duration-300" style={{ backgroundColor: "var(--gold)", transform: menuOpen ? "rotate(-45deg) translateY(-4px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden px-6 pb-6 pt-2"
          style={{ backgroundColor: "rgba(19, 17, 13, 0.98)" }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-sm tracking-wider uppercase border-b"
              style={{ color: "var(--text-muted)", borderColor: "rgba(196, 151, 58, 0.1)", fontFamily: "var(--font-jost)" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { toggle(); setMenuOpen(false); }}
            className="mt-4 w-full text-center py-3 text-sm tracking-wider uppercase border transition-colors duration-300"
            style={{ borderColor: "rgba(196, 151, 58, 0.35)", color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}
          >
            {lang === "fr" ? "Switch to English" : "Passer en français"}
          </button>
          <a
            href="tel:0766831901"
            className="block mt-3 text-center py-3 text-sm tracking-wider uppercase border"
            style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
          >
            07 66 83 19 01
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
