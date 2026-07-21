import About from "@/components/About";
import Athena from "@/components/Athena";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Research from "@/components/Research";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-white">
      <Navbar />

      <Hero />

      <Services />

      <Athena />

      <About />

      <WhyUs />

      <Research />

      <Contact />

      <Footer />
    </main>
  );
}