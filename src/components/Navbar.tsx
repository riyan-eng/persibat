import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data/club';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Tandai menu sesuai section yang sedang dibaca; section di luar menu mengosongkan tanda.
    const hrefs = new Set(navLinks.map((l) => l.href));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const href = `#${e.target.id}`;
          setActive(hrefs.has(href) ? href : '');
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main section').forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-white/5 bg-arang/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Persibat Batang, ke atas">
          <img src="/images/logo.jpg" alt="" className="size-10 rounded-full bg-white object-contain p-0.5" />
          <span className="leading-none">
            <span className="block font-display text-xl tracking-wide">PERSIBAT</span>
            <span className="block font-condensed text-[11px] font-semibold uppercase tracking-[0.25em] text-merah-400">
              Batang
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`relative font-condensed text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:text-white ${
                  active === l.href ? 'text-white' : 'text-kapur/60'
                }`}
              >
                {l.label}
                {active === l.href && (
                  <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-2 h-0.5 bg-merah-500" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#suporter"
          className="hidden rounded-full bg-merah-600 px-5 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-merah-500 md:inline-flex"
        >
          Dukung Persibat
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-full border border-white/15 md:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/5 px-5 md:hidden"
          >
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/5 py-4 font-display text-2xl tracking-wide"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
