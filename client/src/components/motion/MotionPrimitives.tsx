import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  architecturalTransition,
  hairlineDrawVariants,
  revealUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  viewportConfig,
} from '@/lib/motion';
import { cn } from '@/lib/cn';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={revealUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      transition={{ ...architecturalTransition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function HairlineRule({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div aria-hidden="true" className={cn('h-px w-full bg-border-hairline', className)} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      variants={hairlineDrawVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={cn('h-px w-full bg-border-hairline', className)}
    />
  );
}

export function PageTransition({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

