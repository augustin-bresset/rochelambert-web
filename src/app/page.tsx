import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Histoire from "@/components/Histoire";
import GeorgeSand from "@/components/GeorgeSand";
import VisiteGallery from "@/components/VisiteGallery";
import Informations from "@/components/Informations";
import Partenaires from "@/components/Partenaires";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <StatsBar />
      <Histoire />
      <GeorgeSand />
      <VisiteGallery />
      <Informations />
      <Partenaires />
      <Footer />
    </main>
  );
}
