import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { ExecutionSection } from './components/ExecutionSection';
import { CtaSection } from './components/CtaSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
        <Header />
        <main>
          <Hero />
          <AboutSection />
          <PortfolioSection />
          <ServicesSection />
          <ExecutionSection />
          <CtaSection />
        </main>
        <ContactAndFooter />
      </div>
    </MotionConfig>
  );
}
