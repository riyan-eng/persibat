import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Garis lapangan ukuran resmi 105 x 68 m (skala 10 unit per meter).
type Props = {
  className?: string;
  draw?: boolean; // gambar garis secara bertahap saat dimuat
  strokeWidth?: number;
  children?: ReactNode; // isi tambahan di dalam SVG, misalnya bola di titik tengah
};

const lines: { kind: 'path' | 'rect' | 'circle'; props: Record<string, number | string> }[] = [
  { kind: 'rect', props: { x: 10, y: 10, width: 1030, height: 660 } },
  { kind: 'path', props: { d: 'M525 10 V670' } },
  { kind: 'circle', props: { cx: 525, cy: 340, r: 91.5 } },
  // kotak penalti & kotak gawang kiri
  { kind: 'rect', props: { x: 10, y: 138.4, width: 165, height: 403.2 } },
  { kind: 'rect', props: { x: 10, y: 248.4, width: 55, height: 183.2 } },
  { kind: 'path', props: { d: 'M175 266.9 A91.5 91.5 0 0 1 175 413.1' } },
  // kotak penalti & kotak gawang kanan
  { kind: 'rect', props: { x: 875, y: 138.4, width: 165, height: 403.2 } },
  { kind: 'rect', props: { x: 985, y: 248.4, width: 55, height: 183.2 } },
  { kind: 'path', props: { d: 'M875 266.9 A91.5 91.5 0 0 0 875 413.1' } },
  // gawang
  { kind: 'rect', props: { x: 0, y: 303.4, width: 10, height: 73.2 } },
  { kind: 'rect', props: { x: 1040, y: 303.4, width: 10, height: 73.2 } },
  // busur sudut
  { kind: 'path', props: { d: 'M10 20 A10 10 0 0 0 20 10' } },
  { kind: 'path', props: { d: 'M1030 10 A10 10 0 0 0 1040 20' } },
  { kind: 'path', props: { d: 'M10 660 A10 10 0 0 1 20 670' } },
  { kind: 'path', props: { d: 'M1030 670 A10 10 0 0 1 1040 660' } },
];

const spots = [
  [525, 340],
  [120, 340],
  [930, 340],
];

export default function PitchLines({ className, draw = false, strokeWidth = 2.5, children }: Props) {
  const reduce = useReducedMotion();
  const animate = draw && !reduce;

  return (
    <svg viewBox="0 0 1050 680" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      {lines.map(({ kind, props }, i) => {
        const motionProps = animate
          ? {
              initial: { pathLength: 0, opacity: 0 },
              animate: { pathLength: 1, opacity: 1 },
              transition: { duration: 1.4, delay: 0.15 + i * 0.06, ease: [0.65, 0, 0.35, 1] as const },
            }
          : {};
        if (kind === 'rect') return <motion.rect key={i} {...props} {...motionProps} />;
        if (kind === 'circle') return <motion.circle key={i} {...props} {...motionProps} />;
        return <motion.path key={i} {...props} {...motionProps} />;
      })}
      {spots.map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="4" fill="currentColor" stroke="none" />
      ))}
      {children}
    </svg>
  );
}
