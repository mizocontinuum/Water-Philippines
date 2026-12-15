import type { Transition } from 'motion/react';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const STUDIO_SPRING: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
};

export const CAROUSEL_DRAG_SPRING: Transition = {
  type: 'spring',
  stiffness: 440,
  damping: 36,
  mass: 0.45,
};

export const CAROUSEL_SETTLE_SPRING: Transition = {
  type: 'spring',
  stiffness: 230,
  damping: 26,
  mass: 0.85,
};

export const STUDIO_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

export const DURATION_FAST = 0.18;
export const DURATION_BASE = 0.24;
export const DURATION_SLOW = 0.45;

export function backdropMotionProps(reduced: boolean | null) {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: {
      duration: reduced ? 0 : DURATION_FAST,
      ease: STUDIO_EASE,
    },
  };
}

export function modalPanelMotionProps(reduced: boolean | null) {
  return {
    initial: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 },
    transition: {
      duration: reduced ? 0 : 0.22,
      ease: STUDIO_EASE,
    },
  };
}

export function drawerMotionProps(
  reduced: boolean | null,
  side: 'left' | 'right'
) {
  const offset = side === 'right' ? '100%' : '-100%';
  return {
    initial: reduced ? { opacity: 0 } : { x: offset },
    animate: { x: 0, opacity: 1 },
    exit: reduced ? { opacity: 0 } : { x: offset },
    transition: {
      duration: reduced ? 0 : DURATION_BASE,
      ease: STUDIO_EASE,
    },
  };
}

export function dropdownMotionProps(reduced: boolean | null) {
  return {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 },
    transition: {
      duration: reduced ? 0 : DURATION_FAST,
      ease: STUDIO_EASE,
    },
  };
}

export function mobileDrawerMotionProps(reduced: boolean | null) {
  return {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: -8 },
    animate: { opacity: 1, y: 0 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, y: -6 },
    transition: {
      duration: reduced ? 0 : 0.2,
      ease: STUDIO_EASE,
    },
  };
}

export function pageEnterMotionProps(reduced: boolean | null) {
  return {
    initial: reduced ? false : ({ opacity: 0, y: 10 } as const),
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0 : 0.28,
      ease: STUDIO_EASE,
    },
  };
}

export function fadeSwapMotionProps(reduced: boolean | null) {
  return {
    initial: reduced ? { opacity: 1 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, y: -6 },
    transition: {
      duration: reduced ? 0 : 0.22,
      ease: STUDIO_EASE,
    },
  };
}

export function inViewRevealProps(reduced: boolean | null, delay = 0) {
  return {
    initial: reduced ? false : ({ opacity: 0, y: 16 } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: STUDIO_VIEWPORT,
    transition: {
      duration: reduced ? 0 : DURATION_SLOW,
      delay: reduced ? 0 : delay,
      ease: STUDIO_EASE,
    },
  };
}

export function tabIndicatorTransition(reduced: boolean | null): Transition {
  return reduced ? { duration: 0 } : STUDIO_SPRING;
}
