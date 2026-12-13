import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Props = {
  children: ReactNode;
  delay?: number;
  from?: 'up' | 'left' | 'right';
  className?: string;
};

export default function Reveal({ children, delay = 0, from = 'up', className }: Props) {
  const reduce = useReducedMotion();
  const offset = reduce ? 0 : 48;
  const initial =
    from === 'left' ? { opacity: 0, x: -offset } : from === 'right' ? { opacity: 0, x: offset } : { opacity: 0, y: offset };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
