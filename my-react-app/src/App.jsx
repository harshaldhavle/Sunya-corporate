import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RealitySection from './components/RealitySection';
import ResetApproach from './components/ResetApproach';
import ProgramOfferings from './components/ProgramOfferings';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#111827] font-sans animate-page-in">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <RealitySection />
        <ResetApproach />
        <ProgramOfferings />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
