import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import logo from "../../imports/ChatGPT_Image_Jun_2__2026__12_35_47_AM-removebg-preview-1.png";

const greetings = [
  { text: "Vanakkam", lang: "Tamil" },
  { text: "Bonjour", lang: "French" },
  { text: "Marhabaan", lang: "Arabic" },
  { text: "Hello", lang: "English" },
  { logo: true, lang: "Brand", text: "" },
];

type Props = {
  onComplete?: () => void;
};

export default function WelcomeScreen({ onComplete }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= greetings.length - 1) return;

    const timer = setTimeout(() => {
      setIndex((i) => i + 1);
    }, 800);

    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (index >= greetings.length - 1) {
      const delay = greetings[index].logo ? 2400 : 400;
      const t = setTimeout(() => onComplete?.(), delay);
      return () => clearTimeout(t);
    }
  }, [index, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ backgroundColor: "#4B5043" }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{ opacity: [Math.random() * 0.3 + 0.1, Math.random() * 0.6 + 0.3, Math.random() * 0.3 + 0.1] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-6 pb-10 pointer-events-none opacity-20">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-8 h-1" style={{ backgroundColor: "#E2E8C0" }} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center select-none"
        >
          <p
            className="text-[10px] tracking-[0.4em] mb-6 uppercase"
            style={{ color: "#E2E8C0", fontFamily: "'JetBrains Mono', monospace" }}
          >
            {greetings[index].lang}
          </p>
          {greetings[index].logo ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: [0.8, 1.05, 1] }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex flex-col items-center gap-6"
            >
              {/* 
                FUTURE ANIMATION COMPATIBILITY:
                Placeholder for advanced brand logo entry effect (e.g. Decent / Split text, or custom glow).
              */}
              <motion.div
                initial={{ rotate: -5, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex items-center justify-center"
              >
                <img src={logo} alt="Sarvesh Logo" className="h-32 w-auto object-contain" />
              </motion.div>
              <h1
                className="text-5xl uppercase"
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1,
                }}
              >
                Sarvesh
              </h1>
              <p className="max-w-xl text-base leading-8 text-slate-200/80 md:text-lg">
                Welcome to the portfolio.
              </p>
            </motion.div>
          ) : (
            <>
              <h1
                className="tracking-[0.12em] uppercase"
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "clamp(4rem, 12vw, 10rem)",
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1,
                }}
              >
                {greetings[index].text}
              </h1>
              <motion.div
                className="mx-auto mt-8 h-px"
                style={{ backgroundColor: "#E2E8C0", opacity: 0.4 }}
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              />
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-16 flex gap-3">
        {greetings.map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{ backgroundColor: "#E2E8C0" }}
            animate={{
              width: i === index ? 24 : 6,
              height: 6,
              opacity: i === index ? 1 : 0.3,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
