import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EmployeeJourney from './components/EmployeeJourney';
import Features from './components/Features';
import Benefits from './components/Benefits';
import ModulesMarquee from './components/ModulesMarquee';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import DemoVideosSection from './components/DemoVideosSection';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-[var(--color-brand-navy)] selection:bg-[var(--color-brand-green)] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <EmployeeJourney />
        <Features />
        <Benefits />
        <ModulesMarquee />
        <Stats />
        <Testimonials />
        <DemoVideosSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
