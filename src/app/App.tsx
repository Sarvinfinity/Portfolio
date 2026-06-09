import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import HeroCarousel from './components/HeroCarousel';
import { AboutMe } from './components/AboutMe';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Works } from './components/Works';
import { Contact } from './components/Contact';
import WelcomeScreen from './components/WelcomeScreen';

export default function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [showWelcome, setShowWelcome] = useState(true);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['intro', 'experience', 'education', 'works', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F6EF]">
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
      <main className="ml-72 px-0">
        <HeroCarousel />
        <AboutMe />
        <Experience />
        <Education />
        <Works />
        <Contact />
      </main>
      {showWelcome && <WelcomeScreen onComplete={() => setShowWelcome(false)} />}
    </div>
  );
}