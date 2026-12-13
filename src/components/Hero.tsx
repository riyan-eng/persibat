import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, CalendarDays, MapPin, Trophy } from 'lucide-react';
import { club } from '../data/club';
import PitchLines from './football/PitchLines';
import { BallShape } from './football/SoccerBall';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 160]);
  const scale = useTransform(scrollY, [0, 800], [1.08, reduce ? 1.08 : 1.2]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="top" className="relative isolate flex min-h-svh items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-24">
      <motion.img
        src="/images/stadion.jpg"
        alt="Laga Persibat di Stadion Moh. Sarengat, Batang"
        style={{ y, scale }}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-arang via-arang/80 to-merah-900/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-arang via-arang/60 to-transparent" />
      
      {/* Lapangan: garis tergambar, lalu bola menggelinding ke titik tengah */}
      <div className="pointer-events-none absolute left-[calc(78vw-20rem)] top-52 -z-10 w-[40rem] -translate-y-1/2 text-white/15 md:left-auto md:top-1/2 md:-right-[30rem] md:w-[72rem] lg:-right-[22rem]">
        <PitchLines draw strokeWidth={2.5} className="h-auto w-full">
          <g transform="translate(525 340)">
            <motion.g
              initial={reduce ? false : { x: -620, rotate: -760, opacity: 0 }}
              animate={{ x: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 1.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <g transform="scale(0.62)">
                <BallShape id="hero-ball" />
              </g>
            </motion.g>
          </g>
        </PitchLines>
      </div>

      {/* Aksara Jawa "Persibat Batang" sebagai watermark */}
      <motion.p
        aria-hidden
        lang="jv"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="pointer-events-none absolute bottom-6 right-5 -z-10 hidden font-jawa text-6xl text-white/[0.07] md:right-8 md:block lg:text-8xl"
      >
        {club.javanese}
      </motion.p>

      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.p
          {...rise(0.1)}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-merah-500/40 bg-merah-600/15 px-4 py-1.5 font-condensed text-xs font-bold uppercase tracking-[0.25em] text-merah-300"
        >
          Sejak {club.founded}
        </motion.p>

        <h1 className="font-display uppercase leading-[0.86] tracking-tight">
          <span className="sr-only">Persibat Batang, </span>
          <motion.span {...rise(0.2)} className="block text-[clamp(3.5rem,12vw,10.5rem)]">
            Laskar
          </motion.span>
          <motion.span {...rise(0.32)} className="block text-[clamp(3.5rem,12vw,10.5rem)] text-merah-500">
            Alas Roban
          </motion.span>
        </h1>

        <motion.p {...rise(0.45)} className="mt-8 max-w-xl text-lg leading-relaxed text-kapur/75 md:text-xl">
          Persibat Batang, klub sepak bola kebanggaan Kabupaten Batang, Jawa Tengah. Julukannya diambil dari Alas Roban,
          hutan legendaris di jalur Pantura.
        </motion.p>

        <motion.div {...rise(0.58)} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#sejarah"
            className="group inline-flex items-center gap-3 rounded-full bg-merah-600 px-7 py-4 font-condensed text-base font-bold uppercase tracking-[0.15em] text-white shadow-[0_10px_40px_-10px] shadow-merah-600 transition hover:bg-merah-500"
          >
            Kenali Klub
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#jersey"
            className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-condensed text-base font-bold uppercase tracking-[0.15em] transition hover:border-white/50 hover:bg-white/5"
          >
            Lihat Jersey
          </a>
        </motion.div>

        <motion.dl
          {...rise(0.7)}
          className="mt-14 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3"
        >
          {[
            { icon: MapPin, label: 'Markas', value: club.stadium },
            { icon: Trophy, label: 'Kompetisi', value: club.league },
            { icon: CalendarDays, label: 'Berdiri', value: '5 Sep 1974' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 bg-arang/70 px-5 py-4 backdrop-blur">
              <Icon className="size-5 shrink-0 text-emas" />
              <div>
                <dt className="font-condensed text-[11px] font-semibold uppercase tracking-[0.2em] text-kapur/50">
                  {label}
                </dt>
                <dd className="font-condensed text-lg font-bold">{value}</dd>
              </div>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
