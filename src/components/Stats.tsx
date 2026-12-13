import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { stats } from '../data/club';

// Angka ditampilkan per digit dalam ubin, seperti papan skor stadion.
function Digits({ text }: { text: string }) {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      {text.split('').map((ch, i) =>
        /\d/.test(ch) ? (
          <span
            key={i}
            className="relative grid h-[1.35em] w-[0.86em] place-items-center overflow-hidden rounded-md bg-arang-3 shadow-[inset_0_-6px_12px_rgba(0,0,0,0.45)] ring-1 ring-white/10"
          >
            {ch}
            <span className="absolute inset-x-0 top-1/2 h-px bg-black/70" />
          </span>
        ) : (
          <span key={i} className="grid h-[1.35em] place-items-end pb-1 text-[0.7em] text-kapur/50">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  const isYear = value >= 1900 && value <= 2100;
  const width = String(value).length;
  // Tahun tidak diberi pemisah ribuan; semua angka diisi nol di depan agar jumlah ubin tetap.
  const fmt = (v: number) => {
    const padded = String(v).padStart(width, '0');
    return isYear ? padded : padded.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, value]);

  const final = `${isYear ? value : value.toLocaleString('id-ID')}${suffix}`;
  return (
    <span ref={ref} className="flex items-end gap-1.5">
      <span className="sr-only">{final}</span>
      <Digits text={fmt(n)} />
      {suffix && (
        <span aria-hidden="true" className="pb-1 text-[0.6em] text-merah-500">
          {suffix}
        </span>
      )}
    </span>
  );
}

export default function Stats() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-arang-2">
      <div className="flex items-center justify-between border-b border-white/10 bg-merah-600 px-6 py-3 md:px-8">
        <span className="font-display text-xl tracking-wide text-white">PERSIBAT</span>
        <span className="flex items-center gap-2 font-condensed text-sm font-semibold uppercase tracking-[0.2em] text-white/85">
          <span className="size-2 rounded-full bg-emas" /> Papan skor klub
        </span>
      </div>
      <dl className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse bg-arang-2 px-6 py-8 md:px-8">
            <dt className="mt-4 font-condensed text-sm font-semibold uppercase tracking-[0.2em] text-kapur/50">
              {s.label}
            </dt>
            <dd className="font-display text-4xl text-white md:text-5xl">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
