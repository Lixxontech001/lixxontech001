import Navbar from "@/components/site/Navbar";
import CommandMenu from "@/components/site/CommandMenu";
import Hero from "@/components/site/Hero";
import WhyMe from "@/components/site/WhyMe";
import Services from "@/components/site/Services";
import Guarantees from "@/components/site/Guarantees";
import Projects from "@/components/site/Projects";
import Process from "@/components/site/Process";
import About from "@/components/site/About";
import FAQ from "@/components/site/FAQ";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import MobileActionBar from "@/components/site/MobileActionBar";
import SEO from "@/components/site/SEO";

const Index = () => (
  <>
    <SEO />
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-zinc-100 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-zinc-950"
    >
      Skip to content
    </a>
    <Navbar />
    <CommandMenu />
    <main id="main" className="min-h-screen overflow-x-clip bg-[#09090B]">
      <Hero />
      <WhyMe />
      <Services />
      <Guarantees />
      <Projects />
      <Process />
      <About />
      <FAQ />
      <Contact />
    </main>
    <Footer />
    <MobileActionBar />
  </>
);

export default Index;
