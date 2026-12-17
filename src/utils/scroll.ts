import type Lenis from 'lenis';

let activeLenis: Lenis | null = null;

const SMOOTH_SCROLL_EASING = (t: number) =>
  Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function registerSmoothScroller(instance: Lenis | null): void {
  activeLenis = instance;
}

export function getSmoothScroller(): Lenis | null {
  return activeLenis;
}

export function smoothScrollToTop(immediate = false): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (activeLenis) {
    activeLenis.scrollTo(0, {
      immediate: immediate || prefersReduced,
      ...(immediate || prefersReduced
        ? {}
        : { duration: 0.9, easing: SMOOTH_SCROLL_EASING }),
    });
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: immediate || prefersReduced ? 'auto' : 'smooth',
  });
}

export function smoothScrollToSection(
  sectionId: string,
  extraOffset = 12
): void {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const headerHeight =
    document.querySelector('header')?.getBoundingClientRect().height ?? 76;

  if (activeLenis && !prefersReduced) {
    activeLenis.scrollTo(target, {
      offset: -(headerHeight + extraOffset),
      duration: 0.95,
      easing: SMOOTH_SCROLL_EASING,
    });
    return;
  }

  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset
  );

  window.scrollTo({
    top,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}
