import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Features from "@/components/Features";
import Immersive from "@/components/Immersive";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-black text-white w-full overflow-x-hidden">
      <Hero />
      <Showcase />
      <Features />
      <Immersive />
      <CTA />
      <Footer />
    </main>
  );
}
