import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw, Shirt } from 'lucide-react';
import { kits, type Kit } from '../data/club';

type Side = 'depan' | 'belakang';

function KitIllustration({ kit, side }: { kit: Kit; side: Side }) {
  const back = side === 'belakang';
  return (
    <svg
      viewBox="0 0 240 320"
      className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
      role="img"
      aria-label={`Ilustrasi kostum ${kit.label.toLowerCase()} Persibat, tampak ${side}`}
    >
      {/* Kaus */}
      <path
        d="M78 18 L50 26 L8 62 L28 104 L54 90 L54 200 L186 200 L186 90 L212 104 L232 62 L190 26 L162 18 C154 36 138 44 120 44 C102 44 86 36 78 18 Z"
        fill={kit.shirt}
        stroke="rgb(0 0 0 / 0.25)"
        strokeWidth="1.5"
      />
      {/* Kerah: V di depan, bulat di belakang */}
      {back ? (
        <path d="M78 18 C86 30 102 34 120 34 C138 34 154 30 162 18 L156 16 C148 26 136 28 120 28 C104 28 92 26 84 16 Z" fill={kit.trim} />
      ) : (
        <path d="M78 18 C86 36 102 44 120 44 C138 44 154 36 162 18 L150 16 L120 62 L90 16 Z" fill={kit.trim} />
      )}
      {/* Ujung lengan */}
      <path d="M8 62 L28 104 L38 99 L18 57 Z" fill={kit.trim} />
      <path d="M232 62 L212 104 L202 99 L222 57 Z" fill={kit.trim} />
      {/* Garis samping */}
      <path d="M54 110 L60 110 L60 200 L54 200 Z M180 110 L186 110 L186 200 L180 200 Z" fill={kit.trim} opacity="0.8" />
      {back ? (
        <>
          {/* Nama dan nomor punggung */}
          <text x="120" y="76" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="20" letterSpacing="3" fill={kit.trim}>
            BATANG
          </text>
          <text x="120" y="172" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="92" fill={kit.trim}>
            74
          </text>
        </>
      ) : (
        <>
          {/* Lambang */}
          <circle cx="150" cy="80" r="12" fill="#fff" opacity="0.95" />
          <circle cx="150" cy="80" r="8" fill="none" stroke={kit.shirt === '#f4f1ec' ? '#d7141a' : kit.shirt} strokeWidth="2" />
          {/* Nomor dada 74: tahun berdiri */}
          <text x="120" y="160" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="58" fill={kit.trim} opacity="0.95">
            74
          </text>
        </>
      )}
      {/* Celana */}
      <path d="M58 204 L182 204 L190 268 L128 268 L120 236 L112 268 L50 268 Z" fill={kit.shorts} />
      {/* Kaus kaki */}
      <rect x="68" y="276" width="30" height="40" rx="6" fill={kit.socks} />
      <rect x="142" y="276" width="30" height="40" rx="6" fill={kit.socks} />
      <rect x="68" y="282" width="30" height="5" fill={kit.trim} />
      <rect x="142" y="282" width="30" height="5" fill={kit.trim} />
    </svg>
  );
}

export default function JerseyShowcase() {
  const [active, setActive] = useState(kits[0].id);
  const [side, setSide] = useState<Side>('depan');
  const kit = kits.find((k) => k.id === active) ?? kits[0];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-sm">
        <motion.div
          aria-hidden
          animate={{ backgroundColor: kit.shirt }}
          transition={{ duration: 0.6 }}
          className="absolute inset-8 rounded-full opacity-30 blur-3xl"
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={`${kit.id}-${side}`}
            initial={{ opacity: 0, rotateY: -90, scale: 0.92 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: 90, scale: 0.92 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
            style={{ transformPerspective: 900 }}
          >
            <KitIllustration kit={kit} side={side} />
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setSide((v) => (v === 'depan' ? 'belakang' : 'depan'))}
          className="absolute -bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-arang/80 px-5 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.15em] backdrop-blur transition hover:border-white/50"
        >
          <RefreshCw className="size-4" />
          {side === 'depan' ? 'Lihat belakang' : 'Lihat depan'}
        </button>
      </div>

      <div>
        <div role="tablist" aria-label="Pilih jersey" className="inline-flex rounded-full border border-white/10 bg-arang-3 p-1.5">
          {kits.map((k) => (
            <button
              key={k.id}
              role="tab"
              aria-selected={k.id === active}
              onClick={() => setActive(k.id)}
              className="relative rounded-full px-5 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.15em] transition-colors"
            >
              {k.id === active && (
                <motion.span
                  layoutId="kit-pill"
                  className="absolute inset-0 rounded-full bg-merah-600"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className={`relative ${k.id === active ? 'text-white' : 'text-kapur/60 hover:text-white'}`}>
                {k.label}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={kit.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-8"
          >
            <p className="flex items-center gap-2 font-condensed text-sm font-semibold uppercase tracking-[0.2em] text-emas">
              <Shirt className="size-4" /> Kostum {kit.label}
            </p>
            <p className="mt-3 max-w-md text-xl leading-relaxed text-kapur/80">{kit.note}</p>
            <ul className="mt-8 flex gap-6">
              {[
                ['Kaus', kit.shirt],
                ['Aksen', kit.trim],
                ['Celana', kit.shorts],
              ].map(([label, color]) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="size-8 rounded-full ring-2 ring-white/15" style={{ backgroundColor: color }} />
                  <span className="font-condensed text-sm font-semibold uppercase tracking-[0.15em] text-kapur/60">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-kapur/45">Nomor 74 pada ilustrasi merujuk tahun berdiri klub, 1974.</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
