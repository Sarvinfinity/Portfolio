import { motion } from "motion/react";
import logo from "../../imports/ChatGPT_Image_Jun_2__2026__12_35_47_AM-removebg-preview-1.png";

type LandingPageProps = {
  onGetStarted: () => void;
};

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-between bg-[#4B5043] overflow-hidden text-white px-6 py-6 md:py-12">
      {/* 
        FUTURE ANIMATION COMPATIBILITY: 
        Insert React Bits background animation (e.g., Particles, Starfield, or Vortex) here.
        Example: <Particles density={100} speed={0.5} color="#E2E8C0" />
      */}

      {/* Aviation-Inspired Radar Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 flex items-center justify-center">
        <svg className="w-[800px] h-[800px] text-[#E2E8C0]" viewBox="0 0 400 400">
          {/* Outer circle */}
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          {/* Inner circles */}
          <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />

          {/* Grid lines */}
          <line x1="20" y1="200" x2="380" y2="200" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.5" />
          <line x1="200" y1="20" x2="200" y2="380" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.5" />
          <line x1="72.7" y1="72.7" x2="327.3" y2="327.3" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3 3" />
          <line x1="72.7" y1="327.3" x2="327.3" y2="72.7" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3 3" />

          {/* Coordinate Marks */}
          <text x="205" y="35" className="text-[8px] fill-current opacity-60 font-mono">000°</text>
          <text x="350" y="198" className="text-[8px] fill-current opacity-60 font-mono">090°</text>
          <text x="205" y="375" className="text-[8px] fill-current opacity-60 font-mono">180°</text>
          <text x="35" y="198" className="text-[8px] fill-current opacity-60 font-mono">270°</text>

          {/* Sweep Line */}
          <g transform="translate(200,200)">
            <line x1="0" y1="0" x2="0" y2="-180" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" />
            <polygon points="-4,-175 0,-182 4,-175" fill="currentColor" />
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0"
              to="360"
              dur="12s"
              repeatCount="indefinite"
            />
          </g>
        </svg>
      </div>



      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-5xl text-center space-y-6 md:space-y-8 my-4 px-4">

        {/* Animated Brand Emblem */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group flex items-center justify-center"
        >
          {/* Rotating outer rings */}
          <motion.div
            className="absolute w-36 h-36 rounded-full border border-[#E2E8C0]/30 border-dashed"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-32 h-32 rounded-full border border-white/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          {/* Logo container */}
          <div className="relative h-24 w-24 rounded-full flex items-center justify-center transition-all duration-300">
            <img
              src={logo}
              alt="Sarvesh Logo"
              className="h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Headline & Subheading */}
        <div className="space-y-2 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider uppercase text-white leading-none break-words w-full"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            SARVESH
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium tracking-[0.1em] text-[#E2E8C0]/85 uppercase leading-snug max-w-3xl mx-auto px-2"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Frontend Engineer <br className="block sm:hidden" /> <span className="hidden sm:inline">&</span> <br className="block sm:hidden" /> Creative Developer
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 0.4, scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="h-[1px] w-24 bg-[#E2E8C0] mx-auto mt-6"
          />
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-base md:text-lg text-slate-200 max-w-2xl leading-relaxed font-light font-sans px-4"
        >
          Embark on a visual journey detailing flight instrumentation UI, reactive motion components, and interactive developer portfolio experiences.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-4"
        >
          <button
            onClick={onGetStarted}
            className="group relative inline-flex items-center justify-center px-10 py-4 overflow-hidden rounded-full font-semibold uppercase tracking-[0.2em] text-sm text-[#4B5043] bg-[#E2E8C0] transition-all duration-300 hover:text-white hover:bg-[#5E6B4F] shadow-lg shadow-[#E2E8C0]/10 hover:shadow-[#5E6B4F]/30 hover:scale-105 active:scale-95 cursor-pointer"
          >
            {/* 
              FUTURE ANIMATION COMPATIBILITY:
              Placeholder for React Bits splash / hover button effect (e.g. ShinyText).
            */}
            <span>Take off</span>
          </button>
        </motion.div>
      </div>

      {/* Footer Info */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 text-[9px] tracking-[0.35em] text-[#E2E8C0] uppercase font-mono"
      >
        © 2026 // PITCH // ROLL // YAW // PORTFOLIO
      </motion.footer>
    </div>
  );
}
