import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MetricsBar from "@/components/MetricsBar";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <MetricsBar />
      <Services />
      <CaseStudies />
      <HowItWorks />
      <Testimonials />
      <About />
      <FinalCTA />
      <Footer />
    </main>
  );
}
