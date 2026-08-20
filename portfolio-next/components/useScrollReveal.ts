'use client';

import { useEffect } from 'react';

/**
 * Adds the .is-visible class to any element with the .reveal class once it
 * scrolls into view. Runs once on mount; call from the root layout/page so
 * it covers the whole document.
 */
export function useScrollReveal(): void {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window) || targets.length === 0) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
