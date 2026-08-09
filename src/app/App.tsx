import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import HeroLanding from './components/HeroLanding';
import Timeline from './components/Timeline';
import AviationInterests from './components/AviationInterests';
import { Works } from './components/Works';
import { Contact } from './components/Contact';
import WelcomeScreen from './components/WelcomeScreen';
import ProjectDetails from './components/ProjectDetails';
import LandingPage from './components/LandingPage';
import Education from './components/Education';
import { Footer } from './components/Footer';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export default function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'welcome' | 'home'>('landing');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    // Scroll to top of window when changing pages
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <LandingPage onGetStarted={() => setCurrentScreen('welcome')} />
          </motion.div>
        )}

        {currentScreen === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <WelcomeScreen onComplete={() => setCurrentScreen('home')} />
          </motion.div>
        )}

        {currentScreen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <Navigation 
              activeSection={activeSection} 
              onNavigate={handleNavigate} 
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={toggleSidebar}
            />
            
            <main className={`transition-all duration-300 w-full md:w-auto pb-24 md:pb-0 ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-72'} px-0`}>
              <AnimatePresence mode="wait">
                {activeSection === 'intro' && (
                  <motion.div
                    key="intro"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <HeroLanding />
                  </motion.div>
                )}

                {activeSection === 'experience' && (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <Timeline />
                  </motion.div>
                )}

                {activeSection === 'education' && (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <AviationInterests />
                    <Education />
                  </motion.div>
                )}

                {activeSection === 'works' && (
                  <motion.div
                    key="works"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <Works onSelectProject={(project) => {
                      setSelectedProject(project);
                      setActiveSection('project-detail');
                    }} />
                  </motion.div>
                )}

                {activeSection === 'project-detail' && selectedProject && (
                  <motion.div
                    key="project-detail"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <ProjectDetails project={selectedProject} onBack={() => setActiveSection('works')} />
                  </motion.div>
                )}

                {activeSection === 'contact' && (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <Contact />
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Global Footer for all dashboard pages */}
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}