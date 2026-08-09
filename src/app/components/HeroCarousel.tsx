import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Sparkles, Plane, Lightbulb, Trophy } from 'lucide-react';

const slides = [
  {
    category: "About Me",
    title: 'AI & Data Science Student',
    subtitle: 'Building intelligent digital experiences through AI, design, and innovation.',
    tags: ["Frontend Developer", "Technology Enthusiast", "Data Science"],
    icon: Sparkles,
    gradient: "from-[#54584A] to-[#707566]"
  },
  {
    category: "Aviation Passion",
    title: 'Aviation Technology & Systems',
    subtitle: 'Passionate about aviation technology and the future of connected air travel.',
    tags: ["Aircraft", "Flight Technology", "Airline Digital Transformation"],
    icon: Plane,
    gradient: "from-[#4B5043] to-[#54584A]"
  },
  {
    category: "Projects & Innovation",
    title: 'Turning Ideas Into Impact',
    subtitle: 'Turning ideas into impactful products through engineering and creativity.',
    tags: ["AI Projects", "IoT Systems", "Hackathons", "Smart Solutions"],
    icon: Lightbulb,
    gradient: "from-[#707566] to-[#4B5043]"
  },
  {
    category: "Achievements & Leadership",
    title: 'Learning, Building & Leading',
    subtitle: 'Learning, building, and leading through global experiences and innovation.',
    tags: ["SIH Participation", "Global Mobility", "Team Collaboration"],
    icon: Trophy,
    gradient: "from-[#54584A] to-[#707566]"
  },
];

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, containScroll: 'trimSnaps' },
    [Autoplay({ delay: 4500, stopOnInteraction: false })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on('select', onSelect);
    return () => emblaApi.off('select', onSelect);
  }, [emblaApi]);

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-12 rounded-3xl overflow-hidden shadow-2xl shadow-[#54584A]/10 border border-white/40 bg-white/40 backdrop-blur-md">
      <div className="relative overflow-hidden" ref={emblaRef}>
        <div className="flex h-[320px] md:h-[400px] w-full">
          {slides.map((slide, index) => {
            const Icon = slide.icon;
            return (
              <div key={index} className="min-w-full relative flex items-center p-8 md:p-16">
                {/* Background Gradient & Effects */}
                <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-90 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-black/20" />
                
                {/* Glassmorphism Content Area */}
                <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-8 shadow-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E8E3D8]">
                      {slide.category}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
                    {slide.title}
                  </h3>
                  
                  <p className="text-lg text-[#F5F3EE]/90 mb-6 max-w-xl leading-relaxed font-light">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {slide.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-black/20 backdrop-blur-md rounded-full text-xs text-[#E8E3D8] border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              selectedIndex === index ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
