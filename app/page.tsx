import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Hours from "@/components/Hours";
import Booking from "@/components/Booking";
import MapEmbed from "@/components/MapEmbed";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Menu />
        <Gallery />
        <Hours />
        <Booking />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
