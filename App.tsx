import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { ProblemSolution } from './components/ProblemSolution';
import { ScrollTextSection } from './components/ScrollTextSection';
import { Competencies } from './components/Competencies';
import { BestCases } from './components/BestCases';
import { StickyScrollTransition } from './components/StickyScrollTransition';
import { ContactForm } from './components/ContactForm';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';
import { ServicesDetail } from './components/ServicesDetail';

export default function App() {
  // Immer auf der Startseite beginnen wie gewünscht
  const [activePage, setActivePage] = useState<'home' | 'services'>('home');

  const navigateTo = (page: 'home' | 'services') => {
    if (activePage === page) {
      // Wenn man bereits auf der Seite ist: Sanft nach oben scrollen
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Wenn man die Seite wechselt: Sofort nach oben springen
      setActivePage(page);
      window.scrollTo(0, 0);
      
      // URL-Hash aktualisieren ohne Neuladen zu erzwingen
      const newHash = page === 'home' ? '#home' : '#services';
      window.history.pushState(null, '', newHash);
    }
  };

  useEffect(() => {
    // Sicherstellen, dass beim ersten Laden die Startseite angezeigt wird und oben gestartet wird
    if (window.location.hash !== '#home' && window.location.hash !== '') {
      window.history.replaceState(null, '', '#home');
    }
    window.scrollTo(0, 0);

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#services' && activePage !== 'services') {
        setActivePage('services');
        window.scrollTo(0, 0);
      } else if ((hash === '#home' || !hash || hash === '#') && activePage !== 'home') {
        setActivePage('home');
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activePage]);

  return (
    <div className="relative min-h-screen selection:bg-emerald-500 selection:text-white bg-[#d1dbd2]">
      <div className="noise fixed inset-0 z-50 pointer-events-none" />
      
      <Navbar onNavigate={navigateTo} activePage={activePage} />
      
      <main className="relative z-10 flex flex-col gap-0 pb-10">
        {activePage === 'home' ? (
          <div className="flex flex-col">
            {/* 
                Speziell vergrößerter Abstand zwischen Hero und SocialProof 
                Sowie zwischen SocialProof und ProblemSolution
            */}
            <div className="mb-32 md:mb-44 lg:mb-56">
              <Hero onNavigate={navigateTo} />
            </div>
            
            <div className="mb-32 md:mb-44 lg:mb-56">
              <SocialProof />
            </div>

            {/* Ab hier der standardmäßige Sektionsabstand */}
            <div className="flex flex-col gap-16 md:gap-20 lg:gap-24">
              <ProblemSolution onNavigate={navigateTo} />
              <Competencies onNavigate={navigateTo} />
              <StickyScrollTransition onNavigate={navigateTo} />
              <ScrollTextSection />
              <BestCases />
              <BlogSection onNavigate={navigateTo} />
              <ContactForm />
            </div>
          </div>
        ) : (
          <ServicesDetail onNavigate={navigateTo} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
