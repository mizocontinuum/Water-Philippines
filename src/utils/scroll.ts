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

  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset
  );

  window.scrollTo({
    top,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}
