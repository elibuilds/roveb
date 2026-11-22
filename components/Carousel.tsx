'use client'

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

export const carouselImages = [
    { src: '/projects/prampram/IRR.1A.jpg', alt: 'Prampram Residence render' },
    { src: '/projects/ngleshie/ED 1A.jpg', alt: 'Ngleshie-Amanfro Residence and Apartment render' },
    { src: '/projects/ngleshie/ED 3A.jpg', alt: 'Ngleshie-Amanfro Residence and Apartment render' },
    { src: '/projects/atobiase/APARTMENT/BGA 1A.jpg', alt: 'Atobiase Apartment render' },
    { src: '/projects/atobiase/APARTMENT/BGA 3.1.jpg', alt: 'Atobiase Apartment render' },
    { src: '/projects/amamoma/ID 3A.jpg', alt: 'Ama Moma Residence and Apartment render' },
    { src: '/projects/capecoast/HOUSING UNITS/01. ONE BEDROOM UNIT/Scene 2.jpg', alt: 'Cape Coast Hospital Housing one bedroom unit render' },
    { src: '/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 4.jpg', alt: 'Cape Coast Hospital Housing two bedroom unit render' },
    { src: '/projects/herman/SINGLE STOREY/View.2.jpg', alt: 'Herman Residence single storey render' },
    { src: '/projects/herman/TWO STOREY/01.jpg', alt: 'Herman Residence two storey render' },
    { src: '/projects/herman/TWO STOREY/04.1.jpg', alt: 'Herman Residence two storey render' },
];

const Carousel = () => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const currentIndex = useRef(0);
  const isAnimating = useRef(false);
  // Slides are stacked in the viewport, so native lazy-loading would still fetch
  // them all at once. Instead, only mount a slide's image one slide ahead of
  // when it's shown: the current slide plus the next one.
  const [loadedUpTo, setLoadedUpTo] = useState(1);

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

      setLoadedUpTo((current) =>
        Math.max(current, Math.min(next + 1, slides.length - 1))
      );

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
      {carouselImages.map(({ src, alt }, i) => (
        <div key={src} className="slide absolute inset-0 w-full h-full">
          {i <= loadedUpTo ? (
            <Image
              src={src}
              fill
              className="object-cover"
              alt={alt}
              sizes="100vw"
              {...(i === 0 ? { preload: true, fetchPriority: 'high' as const } : {})}
            />
          ) : null}
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}
    </div>
  );
};

export default Carousel;
