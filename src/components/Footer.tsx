"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;

  return (
    <footer id="contact" className="pt-16 pb-8 px-6" style={{ backgroundColor: "var(--dark-2)", borderTop: "1px solid rgba(196, 151, 58, 0.2)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-12 mb-12"
        >
          {/* Branding */}
          <div>
            <a href="#" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/chateau.svg"
                alt="Château de la Rochelambert"
                width={40}
                height={40}
                style={{ filter: "invert(70%) sepia(50%) saturate(400%) hue-rotate(5deg)" }}
              />
              <div>
                <div className="text-base font-bold" style={{ fontFamily: "var(--font-playfair-display)", color: "var(--gold)" }}>
                  Château de la Rochelambert
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                  {f.since}
                </div>
              </div>
            </a>
            <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)", fontWeight: 300 }}>
              {f.tagline}
            </p>
            <div className="mt-6 h-px w-12" style={{ backgroundColor: "var(--gold)" }} />
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase mb-5" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
              {f.navigation}
            </h4>
            <ul className="space-y-3">
              {f.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm tracking-wide transition-colors duration-300"
                    style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold)")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase mb-5" style={{ color: "var(--gold)", fontFamily: "var(--font-jost)" }}>
              {f.contact}
            </h4>
            <ul className="space-y-4">
              <li>
                <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                  {f.phone}
                </p>
                <a
                  href="tel:0766831901"
                  className="text-base transition-colors duration-300"
                  style={{ fontFamily: "var(--font-playfair-display)", color: "var(--parchment)" }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold)")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--parchment)")}
                >
                  07 66 83 19 01
                </a>
              </li>
              <li>
                <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                  Email
                </p>
                <a
                  href="mailto:contact@chateau-de-la-rochelambert.com"
                  className="text-sm transition-colors duration-300 break-all"
                  style={{ color: "var(--parchment)", fontFamily: "var(--font-jost)" }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold)")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--parchment)")}
                >
                  contact@chateau-de-la-rochelambert.com
                </a>
              </li>
              <li>
                <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
                  {f.address}
                </p>
                <p className="text-sm" style={{ color: "var(--parchment)", fontFamily: "var(--font-jost)" }}>
                  {f.addressLine1}
                  <br />
                  {f.addressLine2}
                  <br />
                  <span style={{ color: "var(--text-muted)" }}>{f.near}</span>
                </p>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "rgba(196, 151, 58, 0.1)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jost)" }}>
            © {new Date().getFullYear()} Château de la Rochelambert — Saint-Paulien, Haute-Loire
          </p>
          <p className="text-xs italic" style={{ color: "var(--text-muted)", fontFamily: "var(--font-cormorant-garamond)" }}>
            {f.bottom}
          </p>
        </div>
      </div>
    </footer>
  );
}
