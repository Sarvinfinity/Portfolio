import { motion } from "motion/react";
import { Download, Terminal, Code2, Database, Award, Plane } from 'lucide-react';
import HeroCarousel from './ui/HeroCarousel';

interface HeroLandingProps {
  onExplore: () => void;
  onNavigate: (section: string) => void;
}

export default function HeroLanding({ onExplore, onNavigate }: HeroLandingProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] w-full flex flex-col items-center justify-center py-10 lg:py-16 px-6">
        <div className="max-w-6xl w-full mx-auto relative z-10 flex flex-col items-center justify-center text-center">

          {/* Intro Section */}
          <div className="w-full space-y-6 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-5xl mb-4"
            >
              <HeroCarousel 
                images={[
                  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1600&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop'
                ]} 
              />
            </motion.div>

            <div className="space-y-4 max-w-4xl pt-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-center"
              >
                <h2 className="text-lg md:text-2xl font-bold tracking-[0.2em] text-[#54584A] uppercase mb-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                  Building the Future with AI
                </h2>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl lg:text-[6rem] font-bold tracking-tight text-[#2B2D26] leading-[1.05] break-words px-2"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                Hi, I'm <br className="block sm:hidden" /> <span className="text-[#54584A]">Sarvesh</span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg lg:text-2xl font-medium text-[#54584A]/90 tracking-wide uppercase leading-relaxed px-4"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                <span className="block sm:inline">AI & Data Science Student</span>
                <span className="hidden sm:inline mx-2 text-[#54584A]/40">|</span>
                <span className="block sm:inline">Frontend Developer</span>
                <span className="hidden sm:inline mx-2 text-[#54584A]/40">|</span>
                <span className="block sm:inline mt-2 sm:mt-0">Aviation Technology Enthusiast</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="max-w-3xl mx-auto text-base lg:text-xl leading-relaxed text-[#475467] font-light px-4"
              >
                I am an AI & Data Science undergraduate passionate about building intelligent applications,
                modern web experiences, and technology-driven solutions. My interests span artificial intelligence,
                aviation technology, cloud transformation, and user-centric digital products.
              </motion.p>
            </div>

            {/* Single CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-2"
            >
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/40 bg-white/30 backdrop-blur-md px-10 py-4 text-sm font-semibold text-[#2B2D26] shadow-lg transition-all duration-300 hover:bg-white/50 hover:shadow-xl hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                <span className="tracking-wide uppercase relative z-10">Get My Resume</span>
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-1 relative z-10" />
              </a>
            </motion.div>
          </div>

        </div>
      </section>

      {/* About / Skills / Certifications Section */}
      <section id="about-section" className="relative w-full py-24 px-6 lg:px-12 bg-[#F5F3EE]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">

          {/* Left Column: Intro */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 h-full"
          >
            <div className="h-full rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-8 shadow-xl shadow-[#54584A]/5 flex flex-col gap-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#54584A] to-[#707566] text-white shadow-md">
                <Plane className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#2B2D26]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Personal Profile</h3>
              <div className="space-y-4 text-sm text-[#475467] leading-relaxed">
                <p>
                  As an aspiring technologist specializing in AI & Data Science, my focus lies in crafting intelligent, data-driven systems that solve complex real-world problems.
                </p>
                <p>
                  My deep passion for aviation technology drives me to explore intersections between aerospace operations and artificial intelligence, envisioning the future of connected air travel and intelligent fleet management.
                </p>
                <p>
                  Beyond data, I possess strong frontend development skills, allowing me to build premium, user-centric interfaces that make complex data accessible and intuitive.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Center Column: Skills */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-4 h-full"
          >
            <div className="h-full rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-8 shadow-xl shadow-[#54584A]/5 flex flex-col gap-8">
              <h3 className="text-2xl font-bold text-[#2B2D26] mb-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Technical Skills</h3>

              {/* Programming */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[#54584A]">
                  <Terminal className="h-5 w-5" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider">Programming</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'Java', 'JavaScript', 'SQL'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-white/60 border border-white/50 rounded-lg text-xs font-medium text-[#475467] shadow-sm hover:bg-white hover:text-[#2B2D26] transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Frontend */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[#54584A]">
                  <Code2 className="h-5 w-5" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider">Frontend</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-white/60 border border-white/50 rounded-lg text-xs font-medium text-[#475467] shadow-sm hover:bg-white hover:text-[#2B2D26] transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[#54584A]">
                  <Database className="h-5 w-5" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider">Backend</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express', 'Django', 'MongoDB', 'PostgreSQL'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-white/60 border border-white/50 rounded-lg text-xs font-medium text-[#475467] shadow-sm hover:bg-white hover:text-[#2B2D26] transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Certifications & Expertise */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-4 h-full flex flex-col gap-6"
          >
            {/* Certifications Area */}
            <div className="rounded-3xl border border-white/40 bg-[#54584A] p-8 shadow-xl shadow-[#54584A]/10 text-white flex-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 h-32 w-32 rounded-full bg-white/10 blur-2xl transition-transform group-hover:scale-150 duration-700" />
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <Award className="h-6 w-6 text-white/80" />
                <h3 className="text-xl font-bold" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Certifications</h3>
              </div>
              <div className="space-y-3 relative z-10">
                {[
                  'AWS Certified Solutions Architect',
                  'IBM AI Engineering Professional',
                  'Google Cloud Data Analytics',
                  'DeepLearning.AI Specialization'
                ].map((cert) => (
                  <div key={cert} className="flex items-start gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/5">
                    <div className="mt-1 h-1.5 w-1.5 rounded-full bg-white/60 flex-shrink-0" />
                    <span className="text-sm font-medium text-white/90 leading-tight">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Expertise Area */}
            <div className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-8 shadow-xl shadow-[#54584A]/5">
              <h3 className="text-xl font-bold text-[#2B2D26] mb-5" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Areas of Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Machine Learning', 'Generative AI', 'Aviation Technology',
                  'Frontend Development', 'Cloud Computing', 'RAG Applications',
                  'Intelligent Systems', 'Data Analytics'
                ].map((expertise) => (
                  <span key={expertise} className="px-4 py-2 bg-gradient-to-r from-white/60 to-white/40 border border-white/60 rounded-full text-xs font-semibold text-[#54584A] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default">
                    {expertise}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}