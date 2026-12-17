import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import CharacterShowcase from "./components/CharacterShowcase";
import FeaturesSection from "./components/FeaturesSection";
import EnvironmentsSection from "./components/EnvironmentsSection";
import GameplayGallery from "./components/GameplayGallery";
import PreBookingSection from "./components/PreBookingSection";
import ReleaseSection from "./components/ReleaseSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF6EA] text-[#262E30]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#262E30] focus:px-4 focus:py-2 focus:font-pixel focus:text-xs focus:text-[#FAF6EA]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CharacterShowcase />
        <FeaturesSection />
        <EnvironmentsSection />
        <GameplayGallery />
        <PreBookingSection />
        <ReleaseSection />
      </main>

      <Footer />
    </div>
  );
}
