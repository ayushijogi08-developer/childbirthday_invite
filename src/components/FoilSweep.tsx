import { useRef, type ReactNode } from 'react';
import { useInView } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface FoilSweepProps {
  children: ReactNode;
  className?: string;
}

export function FoilSweep({ children, className = '' }: FoilSweepProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  const activeClass =
    isInView && !prefersReducedMotion ? 'foil-sweep-active' : '';

  return (
    <div ref={ref} className={`foil-sweep ${activeClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
