import { useEffect, useState } from 'react';

/**
 * Fades `.reveal` elements in as they scroll into view.
 * index.html adds `js` to <html> before first paint so content starts hidden only when this will run;
 * `motion-ready` tells that inline script the reveal system loaded (otherwise it un-hides everything).
 */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('motion-ready');
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Tracks which section is in the middle of the screen, for the nav indicator. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  const key = ids.join(',');

  useEffect(() => {
    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // Pick the last section (in page order) crossing the middle band; none means we're in the hero.
        const current = sections.filter((s) => visible.has(s.id)).at(-1);
        setActive(current?.id ?? '');
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [key]);

  // Keep the active link visible in the scrollable mobile nav.
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.mobile-nav');
    const link = bar?.querySelector<HTMLElement>(`[data-nav="${active}"]`);
    if (!bar) return;
    const left = link ? link.offsetLeft - bar.clientWidth / 2 + link.offsetWidth / 2 : 0;
    bar.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  return [active, setActive] as const;
}
