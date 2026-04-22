import DeepWebCanvas from '@/components/DeepWebCanvas';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/sections/HeroSection';
import AboutSection from '@/sections/AboutSection';
import TrainingSection from '@/sections/TrainingSection';
import TechStackSection from '@/sections/TechStackSection';
import MembersSection from '@/sections/MembersSection';
import JoinSection from '@/sections/JoinSection';

export default function HomePage() {
  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#050A14' }}>
      <DeepWebCanvas />
      <Header />
      <main className="relative">
        <HeroSection />
        <AboutSection />
        <TrainingSection />
        <TechStackSection />
        <MembersSection />
        <JoinSection />
      </main>
      <Footer />
    </div>
  );
}
