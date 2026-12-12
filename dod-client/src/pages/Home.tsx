import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { About } from "../components/sections/About";
import { Gallery } from "../components/sections/Gallery";
import { Hero } from "../components/sections/Hero";
import { Location } from "../components/sections/Location";
import { Program } from "../components/sections/Program";
import { Registration } from "../components/sections/Registration";
import { Specialties } from "../components/sections/Specialties";
import { Scanlines } from "../components/ui/ScanLines";

function Home() {
  return (
    <div className="min-h-screen scroll-smooth bg-[#0A0C0A] font-sans text-[#D8DED8] antialiased selection:bg-[#F5A623] selection:text-[#0A0C0A]">
      <Scanlines />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Program />
        <Location />
        <Gallery />
        <Registration />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
