import Testimonials from "./components/Testimonials";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Articles from "./components/Articles";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#F7F8F5] overflow-hidden">

      {/* Matcha Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-[#44624a]/15 blur-[140px] pointer-events-none" />

      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <About />
      <Articles />
      <FAQ />
      <Contact />
      <Footer />

    </main>
  );
}