import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { animate, hover, inView } from 'motion';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // 1. Lenis Smooth Scroll + sinkronisasi ke GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: 0.9,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.scrollTo(0, { immediate: true });
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth scroll untuk anchor link (#...)
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') {
        e.preventDefault();
        lenis.scrollTo(0);
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (targetEl instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: -120 });
      }
    });
  });

  // 2. Hero entrance animation (langsung jalan saat halaman dibuka)
  const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-item]');
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      opacity: 0,
      y: 24,
      duration: 0.75,
      stagger: 0.14,
      ease: 'power3.out',
      force3D: true,
      clearProps: 'transform,opacity',
    });
  }

  // 3. GSAP + ScrollTrigger: elemen section masuk satu per satu (staggered)
  document.querySelectorAll<HTMLElement>('[data-gsap-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-gsap-item]');
    if (items.length === 0) return;

    gsap.from(items, {
      opacity: 0,
      y: 28,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      force3D: true,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 85%',
        once: true,
      },
    });
  });

  // 4. Motion: animasi masuk card & hover card
  document.querySelectorAll<HTMLElement>('[data-motion-card]').forEach((card) => {
    const index = Number(card.dataset.motionIndex ?? '0');
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px) scale(0.97)';

    inView(
      card,
      () => {
        animate(
          card,
          { opacity: 1, y: 0, scale: 1 },
          {
            duration: 0.55,
            delay: Math.min(index * 0.08, 0.4),
            ease: [0.22, 1, 0.36, 1],
          },
        );
      },
      { amount: 0.15 },
    );

    hover(card, (element) => {
      animate(element, { y: -6, scale: 1.02 }, { duration: 0.22, ease: 'easeOut' });
      return () => {
        animate(element, { y: 0, scale: 1 }, { duration: 0.22, ease: 'easeOut' });
      };
    });
  });

  // 5. Motion: hover effect halus pada tombol CTA
  document.querySelectorAll<HTMLElement>('[data-motion-btn]').forEach((btn) => {
    hover(btn, (element) => {
      animate(element, { scale: 1.03 }, { duration: 0.18, ease: 'easeOut' });
      return () => {
        animate(element, { scale: 1 }, { duration: 0.18, ease: 'easeOut' });
      };
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}

