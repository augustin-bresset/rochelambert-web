import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Château de la Rochelambert — Dix siècles d'histoire en Haute-Loire",
  description:
    "Visitez le Château de la Rochelambert à Saint-Paulien, Haute-Loire. Un voyage à travers dix siècles d'histoire, de la chaussée Jules César aux collections d'antiquités de M. Bresset. Ouvert du mardi au dimanche.",
  keywords:
    "château, Rochelambert, Haute-Loire, Saint-Paulien, visite, histoire, médiéval, George Sand, Puy-en-Velay",
  openGraph: {
    title: "Château de la Rochelambert",
    description: "Un voyage à travers dix siècles d'histoire en Haute-Loire",
    type: "website",
    locale: "fr_FR",
  },
};

import { LangProvider } from "@/context/LangContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${playfairDisplay.variable} ${cormorantGaramond.variable} ${jost.variable}`}
    >
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
