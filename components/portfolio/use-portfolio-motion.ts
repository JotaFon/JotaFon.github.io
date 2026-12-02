'use client';

import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function usePortfolioMotion({ rootRef, enabled, language }: { rootRef: RefObject<HTMLDivElement | null>; enabled: boolean; language?: string }) {
  const introPlayedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const media = gsap.matchMedia();
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    let disposed = false;

    if (!root || !enabled) {

      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 761px)', pointer: '(hover: hover) and (pointer: fine)' }, ({ conditions }) => {
      const { motion, desktop, pointer } = conditions ?? {};
      const removeListeners: (() => void)[] = [];

      if (!motion) {

        return;
      }

      const context = gsap.context(() => {
        if (!introPlayedRef.current) {
          introPlayedRef.current = true;

          gsap.fromTo('.hero h1 span', { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: 'power3.out', stagger: .1, clearProps: 'all' });
          gsap.from('.hero-summary, .hero-top', { opacity: 0, y: 18, delay: .5, duration: 1, clearProps: 'all' });
        }

        gsap.to('.reading-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: .2 } });

        if (desktop) {
          gsap.to('.hero-copy', { y: -65, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .7 } });
        }

        gsap.to('.hero-glow', { yPercent: 30, scale: 1.25, opacity: .1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
        /* The film-strip dividers advance a few frames while their section crosses the screen. */
        gsap.utils.toArray<HTMLElement>('.work, .contact').forEach((element) => {
          gsap.fromTo(element, { '--film': '0px' }, { '--film': '-196px', ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: .6 } });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.from(element, { y: 36, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true }, clearProps: 'all' });
        });
        gsap.utils.toArray<HTMLElement>('[data-heading]').forEach((element) => {
          gsap.from(element, { y: 30, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true }, clearProps: 'all' });
        });
        gsap.utils.toArray<HTMLElement>('.experience').forEach((element) => {
          gsap.from(element.querySelectorAll('.experience-company, .experience-date, .experience-plus'), { y: 25, opacity: 0, stagger: .07, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 91%', once: true }, clearProps: 'all' });
        });

        /* Any layout change (accordion, breakpoints, late assets) moves the trigger positions. */
        const observer = new ResizeObserver(() => {
          clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
        });

        observer.observe(root);
        removeListeners.push(() => observer.disconnect());

        gsap.fromTo('.reading-word', { color: '#747474' }, { color: '#202020', stagger: .08, ease: 'none', scrollTrigger: { trigger: '.reading-statement', start: 'top 83%', end: 'bottom 48%', scrub: .45 } });
        gsap.fromTo('.art-code > span:first-child', { xPercent: -6 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: '.about-grid', start: 'top bottom', end: 'bottom top', scrub: 1 } });
        gsap.fromTo('.art-code > span:last-child', { xPercent: 5 }, { xPercent: -2, ease: 'none', scrollTrigger: { trigger: '.about-grid', start: 'top bottom', end: 'bottom top', scrub: 1 } });
        gsap.from('.skill-group', { y: 30, opacity: 0, stagger: .13, duration: .8, scrollTrigger: { trigger: '.skills', start: 'top 88%', once: true }, clearProps: 'all' });

        if (pointer) {
          root.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((element) => {
            const moveX = gsap.quickTo(element, 'x', { duration: .45, ease: 'power3.out' });
            const moveY = gsap.quickTo(element, 'y', { duration: .45, ease: 'power3.out' });
            const onMove = ({ clientX, clientY }: PointerEvent) => {
              const { left, top, width, height } = element.getBoundingClientRect();

              moveX((clientX - left - width / 2) * .18);
              moveY((clientY - top - height / 2) * .18);
            };
            const onLeave = () => { moveX(0); moveY(0); };

            element.addEventListener('pointermove', onMove);
            element.addEventListener('pointerleave', onLeave);
            removeListeners.push(() => {
              element.removeEventListener('pointermove', onMove);
              element.removeEventListener('pointerleave', onLeave);
            });
          });
        }
      }, root);

      return () => { removeListeners.forEach((remove) => remove()); context.revert(); };
    });

    void document.fonts.ready.then(() => {
      if (!disposed) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      disposed = true;
      clearTimeout(refreshTimer);
      media.revert();
    };
  }, [rootRef, enabled, language]);
}
