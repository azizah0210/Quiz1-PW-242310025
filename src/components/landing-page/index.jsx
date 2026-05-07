import LandingLayout from "./_layout";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Services from "./components/services";
import Artists from "./components/artist";
import Contact from "./components/contact";

export default function VelvetBeatLanding() {
  return (
    <LandingLayout>
      <Navbar />
      <Hero />
      <Services />
      <Artists />
      <Contact />
      <footer className="py-5 text-center bg-black bg-opacity-50">
        <p className="opacity-50 m-0 text-white">
          &copy; 2026 VelvetBeat Studio
        </p>
      </footer>
    </LandingLayout>
  );
}
