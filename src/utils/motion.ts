import type { Transition } from 'motion/react';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const CAROUSEL_DRAG_SPRING: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 36,
  mass: 0.42,
};

export const CAROUSEL_SETTLE_SPRING: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 28,
  mass: 0.7,
};

const STUDIO_VIEWPORT = {
  once: true,
  amount: 'some',
  margin: '120px 0px',
} as const;

const DURATION_TAP = 0.09;
const DURATION_FAST = 0.14;
const DURATION_BASE = 0.18;
export const DURATION_SLOW = 0.28;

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
    initial: reduced
      ? { opacity: 0 }
      : { opacity: 0, scale: 0.98, y: 6 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: reduced
      ? { opacity: 0 }
      : { opacity: 0, scale: 0.985, y: 3 },
    transition: {
      duration: reduced ? 0 : DURATION_BASE,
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
    initial: reduced ? { opacity: 0 } : { x: offset, opacity: 0.92 },
    animate: { x: 0, opacity: 1 },
    exit: reduced ? { opacity: 0 } : { x: offset, opacity: 0.92 },
    transition: {
      duration: reduced ? 0 : DURATION_BASE,
      ease: STUDIO_EASE,
    },
  };
}

export function dropdownMotionProps(reduced: boolean | null) {
  return {
    initial: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: -4, scale: 0.988 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: -3, scale: 0.992 },
    transition: {
      duration: reduced ? 0 : DURATION_FAST,
      ease: STUDIO_EASE,
    },
  };
}

export function mobileDrawerMotionProps(reduced: boolean | null) {
  return {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: -5 },
    animate: { opacity: 1, y: 0 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, y: -3 },
    transition: {
      duration: reduced ? 0 : DURATION_BASE,
      ease: STUDIO_EASE,
    },
  };
}

export function pageEnterMotionProps(reduced: boolean | null) {
  return {
    initial: reduced
      ? false
      : ({ opacity: 0, y: 5 } as const),
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0 : DURATION_BASE,
      ease: STUDIO_EASE,
    },
  };
}

export function pageSwapMotionProps(reduced: boolean | null) {
  return {
    initial: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: 5 },
    animate: { opacity: 1, y: 0 },
    exit: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: -3 },
    transition: {
      duration: reduced ? 0 : 0.16,
      ease: STUDIO_EASE,
    },
  };
}

export function fadeSwapMotionProps(reduced: boolean | null) {
  return {
    initial: reduced
      ? { opacity: 1 }
      : { opacity: 0, y: 4 },
    animate: { opacity: 1, y: 0 },
    exit: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: -3 },
    transition: {
      duration: reduced ? 0 : DURATION_FAST,
      ease: STUDIO_EASE,
    },
  };
}

export function inViewRevealProps(reduced: boolean | null, delay = 0) {
  return {
    initial: reduced
      ? false
      : ({ opacity: 0, y: 6 } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: STUDIO_VIEWPORT,
    transition: {
      duration: reduced ? 0 : DURATION_SLOW,
      delay: reduced ? 0 : Math.min(delay, 0.04),
      ease: STUDIO_EASE,
    },
  };
}

export function tabIndicatorTransition(reduced: boolean | null): Transition {
  return reduced
    ? { duration: 0 }
    : { duration: 0.2, ease: STUDIO_EASE };
}

export function studioTapProps(reduced: boolean | null) {
  return {
    whileTap: reduced ? undefined : { scale: 0.975 },
    transition: {
      duration: reduced ? 0 : DURATION_TAP,
      ease: STUDIO_EASE,
    },
  };
}

export function studioButtonMotionProps(reduced: boolean | null) {
  return {
    whileHover: reduced ? undefined : { y: -1.5 },
    whileTap: reduced ? undefined : { scale: 0.975, y: 0 },
    transition: {
      duration: reduced ? 0 : 0.16,
      ease: STUDIO_EASE,
    },
  };
}

export function studioIconTapProps(reduced: boolean | null) {
  return {
    whileHover: reduced ? undefined : { scale: 1.05 },
    whileTap: reduced ? undefined : { scale: 0.94 },
    transition: {
      duration: reduced ? 0 : 0.14,
      ease: STUDIO_EASE,
    },
  };
}

export function studioCardHoverProps(reduced: boolean | null) {
  return {
    whileHover: reduced ? undefined : { y: -3 },
    transition: {
      duration: reduced ? 0 : 0.2,
      ease: STUDIO_EASE,
    },
  };
}
