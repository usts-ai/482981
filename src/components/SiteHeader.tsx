import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type NavKey = 'top' | 'collections' | 'methode' | 'confiance';

type Props = {
  onNav: (key: NavKey) => void;
  brandLabel: string;
  badgeLabel: string;
};

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

export function SiteHeader({ onNav, brandLabel, badgeLabel }: Props) {
  const reduceMotion = useReducedMotion();
  const scrolled = useScrolled(10);
  const [open, setOpen] = useState(false);

  const items = useMemo(
    () =>
      [
        { key: 'collections' as const, label: 'Collections' },
        { key: 'methode' as const, label: 'Méthode' },
        { key: 'confiance' as const, label: 'Confiance' },
      ] as const,
    []
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (k: NavKey) => {
    setOpen(false);
    onNav(k);
  };

  return (
    <header id="top" className="sticky top-0 z-[60]">
      <div className="mx-auto max-w-6xl px-4 pt-3">
        <motion.div
          initial={false}
          animate={{
            backgroundColor: scrolled ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.18)',
            borderColor: scrolled ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.10)',
          }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          className="relative flex items-center justify-between rounded-3xl border px-4 py-3 backdrop-blur"
        >
          <button
            type="button"
            onClick={() => go('top')}
            className="group inline-flex items-center gap-3 text-left"
            aria-label="Retour en haut"
          >
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
              <span className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="absolute -left-5 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full bg-[rgba(230,0,35,0.30)] blur-2xl" />
              </span>
              <span className="relative text-sm font-semibold">V</span>
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-white">
                {brandLabel}
                <span className="text-white/70"> —</span> Atelier
              </span>
              <span className="block text-[11px] text-white/60">{badgeLabel}</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <button
                key={it.key}
                type="button"
                onClick={() => go(it.key)}
                className="group relative rounded-2xl px-3 py-2 text-sm text-white/70 transition hover:text-white"
              >
                <span className="absolute inset-0 rounded-2xl bg-white/0 transition group-hover:bg-white/7" />
                <span className="relative">{it.label}</span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => go('collections')}
              className="ml-1 inline-flex h-10 items-center rounded-2xl bg-white/5 px-4 text-sm font-semibold text-white/90 ring-1 ring-white/10 transition hover:bg-white/8"
            >
              Explorer
              <span className="ml-2 text-white/70">→</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-white/90 ring-1 ring-white/10 transition hover:bg-white/8 md:hidden"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            <span className="text-lg leading-none">{open ? '×' : '≡'}</span>
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden"
          >
            <div className="mx-auto max-w-6xl px-4 pt-2">
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-black/60 p-2 backdrop-blur"
              >
                {items.map((it) => (
                  <button
                    key={it.key}
                    type="button"
                    onClick={() => go(it.key)}
                    className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm text-white/80 transition hover:bg-white/7 hover:text-white"
                  >
                    <span>{it.label}</span>
                    <span className="text-white/60">→</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => go('collections')}
                  className="mt-1 flex w-full items-center justify-between rounded-2xl bg-white/7 px-3 py-3 text-left text-sm font-semibold text-white ring-1 ring-white/10"
                >
                  <span>Découvrir les collections</span>
                  <span>↗</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

