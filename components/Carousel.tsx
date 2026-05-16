'use client'

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

const images = [
  '/projects/herman/01.jpeg',
  '/projects/herman/03.jpeg',
  '/projects/capecoast/Scene 2.png',
  '/projects/capecoast/Scene 13.png',
];

const Carousel = () => {
  const currentIndex = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    const slides = gsap.utils.toArray<HTMLElement>('.slide');

    // Position all slides side-by-side from the start
    gsap.set(slides, {
      xPercent: (i) => i * 100,
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
    });

    const slideNext = () => {
      if (isAnimating.current) return;
      isAnimating.current = true;

      const next = (currentIndex.current + 1) % slides.length;

      // Slide wrapper moves left by one slide width
      gsap.to(slides, {
        xPercent: (i) => (i - next) * 100,
        duration: 1.2,
        ease: 'power2.inOut',
        onComplete: () => {
          currentIndex.current = next;
          isAnimating.current = false;
        },
      });
    };

    const interval = setInterval(slideNext, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="absolute inset-0 w-full overflow-hidden"
    >
      {images.map((src, i) => (
        <div key={src} className="slide absolute inset-0 w-full h-full">
          <Image
            src={src}
            fill
            className="object-cover"
            alt={`Slide ${i + 1}`}
            priority={i === 0}
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}
    </div>
  );
};

export default Carousel;
