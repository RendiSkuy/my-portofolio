import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initHomeAnimations(homeRef) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return gsap.context(() => {}, homeRef);
  }

  const ctx = gsap.context(() => {
    // 1. Hero elements fade up
    gsap.utils.toArray('.home-anim').forEach((el, index) => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        delay: index * 0.08,
        ease: 'power2.out',
      });
    });

    // 2. Section scroll trigger animations
    gsap.utils.toArray('.home-card').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      });
    });
  }, homeRef);

  return ctx;
}
