import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="wrap min-h-screen pb-20 pt-10 lg:pt-16">
        {children}
      </main>
      <Footer />
    </>
  );
}
