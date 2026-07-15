import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Hero from "@/pages/home/components/sections/hero/Hero";
import Legacy from "@/pages/home/components/sections/legacy/Legacy";
import Principles from "@/pages/home/components/sections/principles/Principles";
import Collection from "@/pages/home/components/sections/collection/Collection";
import DesignPhilosophy from "@/pages/home/components/sections/design-philosophy/DesignPhilosophy";
import Associations from "@/pages/home/components/sections/associations/Associations";
import Partners from "@/pages/home/components/sections/partners/Partners";
import Contact from "@/pages/home/components/sections/contact/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main>
        <Hero />
        <Legacy />
        <Principles />
        <Collection />
        <DesignPhilosophy />
        <Associations />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
