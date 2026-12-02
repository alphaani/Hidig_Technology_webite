import type { Transition, Variants } from 'framer-motion';

/**
 * Architectural easing curve — crisp deceleration without bounce.
 */
export const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const architecturalTransition: Transition = {
  duration: 0.55,
  ease: ARCHITECTURAL_EASE,
};

export const fastTransition: Transition = {
  duration: 0.24,
  ease: ARCHITECTURAL_EASE,
};

export const revealUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: architecturalTransition,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: ARCHITECTURAL_EASE,
    },
  },
};

export const hairlineDrawVariants: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0,
  },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.7,
      ease: ARCHITECTURAL_EASE,
    },
  },
};

export const viewportConfig = {
  once: true,
  amount: 0.2,
} as const;

