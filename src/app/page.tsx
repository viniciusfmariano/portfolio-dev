import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { StackMarquee } from "@/components/StackMarquee";
import { Projects } from "@/components/Projects";
import { AboutBento } from "@/components/AboutBento";
import { FocusAreas } from "@/components/FocusAreas";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <StackMarquee />
        <Projects />
        <AboutBento />
        <FocusAreas />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
