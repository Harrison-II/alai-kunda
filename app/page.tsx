import Image from "next/image";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Services from "./components/services";
import CTA from "./components/cta";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32">
        <Hero />
        <Services />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
