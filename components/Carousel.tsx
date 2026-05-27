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
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const currentIndex = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    if (!carouselRef.current) return;

    const slides = gsap.utils.toArray<HTMLElement>(
      carouselRef.current.querySelectorAll('.slide')
    );

    if (slides.length === 0) return;

    gsap.set(slides, {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      x: 0,
      xPercent: 0,
      y: 0,
      clearProps: 'transform',
      autoAlpha: 0,
      zIndex: 0,
    });
    gsap.set(slides[0], { autoAlpha: 1 });

    const slideNext = () => {
      if (isAnimating.current) return;
      isAnimating.current = true;

      const current = currentIndex.current;
      const next = (currentIndex.current + 1) % slides.length;

      gsap.set(slides[next], { zIndex: 2 });
      gsap.set(slides[current], { zIndex: 1 });

      gsap.to(slides[next], {
        autoAlpha: 1,
        duration: 1.2,
        ease: 'power2.inOut',
      });

      gsap.to(slides[current], {
        autoAlpha: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        onComplete: () => {
          currentIndex.current = next;
          isAnimating.current = false;
        },
      });
    };

    const interval = setInterval(slideNext, 4000);
    return () => {
      clearInterval(interval);
      gsap.killTweensOf(slides);
    };
  }, []);

  return (
    <div
      ref={carouselRef}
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
