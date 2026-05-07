import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function Marquee({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const doubled = useMemo(() => [...items, ...items, ...items], [items]);

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black/30">
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_10%_50%,rgba(230,0,35,0.22),transparent_55%),radial-gradient(circle_at_90%_50%,rgba(255,111,0,0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center gap-4">
          <span className="hidden text-xs font-semibold text-white/70 sm:inline">En mouvement</span>
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/55">Défilement fluide</span>
        </div>
      </div>

      <div className="relative pb-4">
        <motion.div
          className="flex w-max items-center gap-3 px-4"
          animate={reduceMotion ? undefined : { x: ['0%', '-33.333%'] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 18,
                  ease: 'linear',
                  repeat: Infinity,
                }
          }
        >
          {doubled.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--c-brand)] opacity-70" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

