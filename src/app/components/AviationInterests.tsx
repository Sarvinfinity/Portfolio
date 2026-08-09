import { motion } from "motion/react";
import { PlaneTakeoff, Cloud, MonitorSmartphone, BrainCircuit, Activity } from 'lucide-react';

const interests = [
  {
    title: "Aviation Technology",
    description: "Deep passion for modern aircraft systems, flight mechanics, and the future of sustainable aviation.",
    icon: PlaneTakeoff,
  },
  {
    title: "Airline Digital Transformation",
    description: "Exploring how legacy carriers are modernizing passenger experiences through digital platforms.",
    icon: Activity,
  },
  {
    title: "AI Applications in Aviation",
    description: "Predictive maintenance, intelligent flight planning, and automated air traffic management systems.",
    icon: BrainCircuit,
  },
  {
    title: "Cloud Computing",
    description: "Scalable infrastructure and cloud-native solutions powering connected air travel.",
    icon: Cloud,
  },
  {
    title: "Frontend Development",
    description: "Crafting premium, accessible, and performant user interfaces for complex systems.",
    icon: MonitorSmartphone,
  },
];

export default function AviationInterests() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#F5F3EE] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#54584A]/10 text-[#54584A] text-xs font-semibold uppercase tracking-wider mb-6">
              <PlaneTakeoff className="w-4 h-4" />
              <span>Core Interests</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-[#2B2D26] mb-6 font-['Rajdhani'] leading-tight">
              Passionate About the Future of Flight & Tech
            </h2>
            
            <p className="text-lg text-[#475467] leading-relaxed mb-8 font-light">
              My technical journey is deeply inspired by aviation. I am fascinated by the intersection of 
              artificial intelligence, digital transformation, and aerospace technology. I aim to build 
              solutions that make air travel more connected, efficient, and intelligent.
            </p>

            {/* Aesthetic decorative element */}
            <div className="relative w-full max-w-sm h-48 rounded-2xl bg-gradient-to-tr from-[#54584A] to-[#707566] overflow-hidden shadow-2xl flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4yKSIvPjwvc3ZnPg==')] opacity-30" />
              <PlaneTakeoff className="w-24 h-24 text-white/80 transform -rotate-12" />
            </div>
          </motion.div>

          {/* Right Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {interests.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-[#54584A]/10 hover:border-[#54584A]/30 transition-all group ${index === 0 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="bg-[#54584A]/5 p-3 rounded-xl inline-block mb-4 group-hover:bg-[#54584A]/10 transition-colors">
                    <Icon className="w-6 h-6 text-[#54584A]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2B2D26] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#475467] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
