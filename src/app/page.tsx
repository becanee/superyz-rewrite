import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Layanan } from "@/components/site/Layanan";
import { Kenapa } from "@/components/site/Kenapa";
import { Contoh } from "@/components/site/Contoh";
import { Proses } from "@/components/site/Proses";
import { Harga } from "@/components/site/Harga";
import { FAQ } from "@/components/site/FAQ";
import { Kontak } from "@/components/site/Kontak";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Marquee />
        <Layanan />
        <Kenapa />
        <Contoh />
        <Proses />
        <Harga />
        <FAQ />
        <Kontak />
      </main>
      <Footer />
    </>
  );
}
