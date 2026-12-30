import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import RecentActivity from "@/components/RecentActivity";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative overflow-x-clip">
        <Hero />
        <Projects />
        <RecentActivity />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
