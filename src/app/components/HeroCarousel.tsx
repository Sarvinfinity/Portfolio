import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import slide1 from '../../imports/ChatGPT_Image_Jun_2__2026__12_35_47_AM-removebg-preview.png';
import slide2 from '../../imports/ChatGPT_Image_Jun_2__2026__12_35_47_AM-removebg-preview-1.png';
import slide3 from '../../imports/image.png';

const slides = [
  {
    title: 'Crafting premium digital experiences',
    subtitle: 'Modern portfolio motion, subtle gradients, and elegant layout for a professional impression.',
    image: slide1,
  },
  {
    title: 'Design-led development',
    subtitle: 'A clean blend of visual storytelling and code-first craftsmanship.',
    image: slide2,
  },
  {
    title: 'Portfolio built for clarity',
    subtitle: 'A bold hero section that communicates your strengths with confidence.',
    image: slide3,
  },
];

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, containScroll: 'trimSnaps' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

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
    <section id="hero" className="relative overflow-hidden bg-[#F7F6EF]">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950" />

        <div className="relative overflow-hidden" ref={emblaRef}>
          <div className="flex h-[560px] w-full">
            {slides.map((slide, index) => (
              <div key={index} className="min-w-full relative">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover brightness-[0.65]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-8 py-10 max-w-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-200/80">
            Signature portfolio
          </span>
          <h2 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
            {slides[selectedIndex].title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-200/80 md:text-lg">
            {slides[selectedIndex].subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="inline-flex items-center justify-center rounded-full bg-[#4B5043] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5E6B4F]">
              View Projects
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Contact Me
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-2 w-12 rounded-full transition ${selectedIndex === index ? 'bg-[#4B5043]' : 'bg-white/30 hover:bg-white/60'}`}
            />
          ))}
        </div>

        <div className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-3">
          <button
            onClick={scrollPrev}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            onClick={scrollNext}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
