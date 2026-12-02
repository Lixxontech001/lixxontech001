import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import WhyMe from "@/components/site/WhyMe";
import Services from "@/components/site/Services";
import Projects from "@/components/site/Projects";
import Process from "@/components/site/Process";
import About from "@/components/site/About";
import FAQ from "@/components/site/FAQ";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import SEO from "@/components/site/SEO";

const Index = () => (
  <>
    <SEO />
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <Hero />
      <WhyMe />
      <Services />
      <Projects />
      <Process />
      <About />
      <FAQ />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
