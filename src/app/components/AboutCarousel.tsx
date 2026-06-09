import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

type Props = { images: string[] };

export default function AboutCarousel({ images }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <div className="embla w-full">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {images.map((src, i) => (
            <div key={i} className="flex-[0_0_80%] md:flex-[0_0_45%] px-2">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img src={src} alt={`slide-${i}`} className="w-full h-48 object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 items-center mt-4">
        <button onClick={scrollPrev} className="px-3 py-2 bg-[#4B5043] text-white rounded">Prev</button>
        <button onClick={scrollNext} className="px-3 py-2 bg-[#4B5043] text-white rounded">Next</button>
      </div>
    </div>
  );
}
