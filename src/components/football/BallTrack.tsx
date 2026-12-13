import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import SoccerBall from './SoccerBall';

// Garis tepi lapangan dengan bola yang menggelinding mengikuti scroll, dari 1974 sampai kini.
export default function BallTrack() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 15%'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const left = useTransform(p, (v) => `calc(${(reduce ? 1 : v) * 100}% - ${(reduce ? 1 : v) * 44}px)`);
  const rotate = useTransform(p, [0, 1], [0, reduce ? 0 : 900]);
  const fill = useTransform(p, (v) => `${(reduce ? 1 : v) * 100}%`);

  return (
    <div ref={ref} className="mt-12" aria-hidden="true">
      <div className="flex justify-between font-display text-xl text-kapur/40">
        <span>1974</span>
        <span>Kini</span>
      </div>
      <div className="relative mt-3 h-11">
        <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/15" />
        <motion.div style={{ width: fill }} className="absolute left-0 top-1/2 h-0.5 -translate-y-px bg-merah-500" />
        <motion.div style={{ left, rotate }} className="absolute top-0 size-11">
          <SoccerBall id="track-ball" className="size-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)]" />
        </motion.div>
      </div>
    </div>
  );
}
