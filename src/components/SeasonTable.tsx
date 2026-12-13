import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { seasons } from '../data/club';

// Rekor lengkap per musim, dibuka atas permintaan pengunjung.
export default function SeasonTable() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="rekor-musim"
        className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 font-condensed text-sm font-bold uppercase tracking-[0.15em] transition hover:border-white/50 hover:bg-white/5"
      >
        {open ? 'Tutup rekor musim' : 'Lihat rekor musim ke musim'}
        <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="rekor-musim"
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-arang">
              <table className="w-full text-left text-[15px]">
                <caption className="sr-only">Hasil Persibat Batang per musim</caption>
                <thead className="bg-arang-3 font-condensed text-xs uppercase tracking-[0.2em] text-kapur/50">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold md:px-7">Musim</th>
                    <th scope="col" className="px-3 py-3 font-semibold">Kompetisi</th>
                    <th scope="col" className="px-3 py-3 font-semibold">Hasil</th>
                  </tr>
                </thead>
                <tbody>
                  {seasons.map((s) => (
                    <tr key={s.season} className="border-t border-white/5">
                      <th scope="row" className="px-5 py-3 font-display text-lg font-normal text-merah-500 md:px-7">
                        {s.season}
                      </th>
                      <td className="px-3 py-3 font-semibold">{s.division}</td>
                      <td className="px-3 py-3 text-kapur/65">
                        {s.result}
                        {s.move && (
                          <span
                            className={`ml-2 inline-block rounded-full px-2 py-0.5 font-condensed text-[11px] font-bold uppercase tracking-wider ${
                              s.move === 'naik' ? 'bg-emas/15 text-emas' : 'bg-merah-600/20 text-merah-300'
                            }`}
                          >
                            {s.move === 'naik' ? 'Promosi' : 'Degradasi'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-kapur/45">
              Musim yang tidak tercantum: klub tidak ikut kompetisi atau kompetisi dihentikan. Sumber: Wikipedia.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
