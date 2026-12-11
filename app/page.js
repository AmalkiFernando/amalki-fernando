import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import About from "@/sections/About";
import Activities from "@/sections/Activities";
import Certifications from "@/sections/Certifications";
import Contact from "@/sections/Contact";
import Education from "@/sections/Education";
import Hero from "@/sections/Hero";
import Journey from "@/sections/Journey";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Journey />
        <Activities />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
