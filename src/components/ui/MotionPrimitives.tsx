'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, HTMLMotionProps, useInView } from 'framer-motion';

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

function useRevealInView(ref: React.RefObject<HTMLElement | null>, immediate = false) {
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [hasShown, setHasShown] = useState(immediate);

  useEffect(() => {
    if (immediate || hasShown) {
      if (!hasShown) setHasShown(true);
      return;
    }
    if (isInView) {
      setHasShown(true);
      return;
    }

    const checkPosition = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 40) {
        setHasShown(true);
      }
    };

    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', checkPosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkPosition);
      window.removeEventListener('resize', checkPosition);
    };
  }, [immediate, isInView, hasShown, ref]);

  return immediate || hasShown;
}

interface FadeUpProps extends HTMLMotionProps<'div'> {
  delay?: number;
  duration?: number;
  immediate?: boolean;
  children: React.ReactNode;
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.45,
  immediate = false,
  className = '',
  ...props
}: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useRevealInView(ref, immediate);

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration,
          delay,
          ease: ARCHITECTURAL_EASE,
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  staggerDelay?: number;
  immediate?: boolean;
}

export function StaggerGrid({
  children,
  staggerDelay = 0.06,
  immediate = false,
  className = '',
  ...props
}: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useRevealInView(ref, immediate);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
}

export function StaggerItem({ children, className = '', ...props }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.45,
            ease: ARCHITECTURAL_EASE,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
