import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import ParticleField from "@/components/ParticleField";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Production from "@/components/Production";
import Skills from "@/components/Skills";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#hero"
        className="sr-only z-[1001] rounded-full bg-violet px-4 py-2 font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Preloader />
      <Cursor />
      <ParticleField />
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Production />
        <Skills />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
