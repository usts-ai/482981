import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Props = {
  kicker: string;
  title: string;
  subtitle: string;
};

export function SectionHeading({ kicker, title, subtitle }: Props) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -120px 0px' }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75 backdrop-blur"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--c-accent)] shadow-[0_0_0_4px_rgba(255,111,0,0.12)]" />
        <span>{kicker}</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -120px 0px' }}
        transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -120px 0px' }}
        transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mt-3 text-pretty text-sm leading-relaxed text-white/70 sm:text-base"
      >
        {subtitle}
      </motion.p>
    </div>
  );
}

