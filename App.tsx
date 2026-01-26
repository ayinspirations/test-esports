
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { ProblemSolution } from './components/ProblemSolution';
import { ScrollTextSection } from './components/ScrollTextSection';
import { Competencies } from './components/Competencies';
import { BestCases } from './components/BestCases';
import { WhyUs } from './components/WhyUs';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { ServicesDetail } from './components/ServicesDetail';
import { ScrollToCasesCTA } from './components/ScrollToCasesCTA';

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'services'>('home');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const hash = window.location.hash;
    if (hash === '#services') {
      setActivePage('services');
    } else {
      setActivePage('home');
    }

    const handleHashChange = () => {
      const currentHash = window.location.hash;
      if (currentHash === '#services') {
        setActivePage('services');
        window.scrollTo(0, 0);
      } else if (currentHash === '#home' || currentHash === '') {
        setActivePage('home');
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: 'home' | 'services') => {
    if (activePage === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActivePage(page);
      window.scrollTo(0, 0);
      const newHash = page === 'home' ? '#home' : '#services';
      window.history.pushState(null, '', newHash);
    }
  };

  const scrollToSection = (id: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  if (!isMounted) {
    return <div className="min-h-screen bg-[#d1dbd2]" />;
  }

  // baseTransition used for Gap A, C, and D
  const baseTransition = "pt-16 md:pt-24";
  const standardSectionPadding = "py-24 md:py-32";

  return (
    <div className="relative min-h-screen selection:bg-emerald-500 selection:text-white bg-[#d1dbd2]">
      <div className="noise fixed inset-0 z-50 pointer-events-none" />
      
      <Navbar onNavigate={navigateTo} scrollToSection={scrollToSection} activePage={activePage} />
      
      <main className="relative z-10 flex flex-col gap-0 pb-10">
        {activePage === 'home' ? (
          <div className="flex flex-col">
            <Hero onNavigate={navigateTo} scrollToSection={scrollToSection} />
            
            {/* Gap A: Hero -> SocialProof Headline */}
            <div className={baseTransition}>
              <SocialProof />
            </div>

            {/* Gap C: Logo Banner -> ScrollToCasesCTA */}
            {/* Note: Internal SocialProof pb-16/24 handles Gap B */}
            <div className={baseTransition}>
              <ScrollToCasesCTA onScroll={scrollToSection} />
            </div>

            <div className="flex flex-col">
              {/* Gap D: ScrollToCasesCTA -> ProblemSolution (matches Gap A) */}
              <div className={baseTransition}>
                <div className={standardSectionPadding}>
                  <ProblemSolution onNavigate={navigateTo} scrollToSection={scrollToSection} />
                </div>
              </div>
              
              <div className="py-16 md:py-24">
                <ScrollTextSection />
              </div>
              
              <div className={standardSectionPadding}>
                <Competencies onNavigate={navigateTo} />
              </div>

              <div className={`${standardSectionPadding} px-6 md:px-14`}>
                <WhyUs />
              </div>

              <div className={standardSectionPadding} id="best-cases-container">
                <BestCases onScroll={scrollToSection} />
              </div>

              <div className={standardSectionPadding}>
                <ContactForm />
              </div>
            </div>
          </div>
        ) : (
          <ServicesDetail onNavigate={navigateTo} />
        )}
      </main>

      <Footer onNavigate={navigateTo} scrollToSection={scrollToSection} />
    </div>
  );
}
