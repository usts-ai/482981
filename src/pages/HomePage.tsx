import React, { useMemo, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { ProductCard, type Product } from '../components/ProductCard';
import { Marquee } from '../components/Marquee';
import { SectionHeading } from '../components/SectionHeading';
import { GlowCursor } from '../components/GlowCursor';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';

const PALETTE = {
  ink: '#000000',
  paper: '#FFFFFF',
  brand: '#E60023',
  accent: '#FF6F00',
  success: '#4CAF50',
  blush: '#FFC0CB',
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function useIsTouchDevice() {
  const [isTouch] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      'ontouchstart' in window ||
      (navigator?.maxTouchPoints ?? 0) > 0 ||
      (navigator as any)?.msMaxTouchPoints > 0
    );
  });
  return isTouch;
}

export function HomePage() {
  const reduceMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const mainRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.2 });
  const progressScaleX = useTransform(spring, [0, 1], [0, 1]);

  const heroShift = useTransform(scrollYProgress, [0, 0.35], [0, reduceMotion ? 0 : -80]);
  const heroBlur = useTransform(scrollYProgress, [0, 0.25], [0, reduceMotion ? 0 : 10]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0.92]);
  const heroFilter = useMotionTemplate`blur(${heroBlur}px)`;

  const products = useMemo<Product[]>(
    () => [
      {
        id: 'p1',
        name: 'Casque Studio Pulse',
        price: 149,
        badge: 'Nouveau',
        tone: 'brand',
        image:
          'https://images.unsplash.com/photo-1518441902117-f0a781dc2d45?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'p2',
        name: 'Montre Minimal Orbit',
        price: 219,
        badge: 'Tendance',
        tone: 'accent',
        image:
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'p3',
        name: 'Sac City+',
        price: 89,
        badge: 'Édition limitée',
        tone: 'blush',
        image:
          'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'p4',
        name: 'Sneakers Airline',
        price: 129,
        badge: 'Best-seller',
        tone: 'success',
        image:
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'p5',
        name: 'Lampe Halo',
        price: 59,
        badge: 'Design',
        tone: 'accent',
        image:
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'p6',
        name: 'Kit Café Barista',
        price: 74,
        badge: 'Coup de cœur',
        tone: 'brand',
        image:
          'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    []
  );

  const highlights = useMemo(
    () => [
      {
        title: 'Refonte premium',
        desc: 'Une vitrine moderne inspirée des sites primés, avec des transitions soignées et une hiérarchie ultra claire.',
      },
      {
        title: 'SEO & campagnes',
        desc: 'Une page pensée pour mettre en avant les leviers: acquisition, tracking, performance, et contenus.',
      },
      {
        title: 'CMS ready',
        desc: 'Des sections modulaires: collections, éditorial, avantages, et storytelling, parfaites pour un contenu évolutif.',
      },
    ],
    []
  );

  const chips = useMemo(
    () => [
      'Livraison express 24–48h',
      'Retours gratuits 30 jours',
      'Paiement sécurisé',
      'Nouveautés chaque semaine',
      'Offres Google Ads prêtes',
      'Optimisation performance',
    ],
    []
  );

  const onScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
      <div
        ref={mainRef}
        className="min-h-dvh bg-black text-white selection:bg-[rgba(255,192,203,0.35)] selection:text-white"
        style={
          {
            '--c-brand': PALETTE.brand,
            '--c-accent': PALETTE.accent,
            '--c-success': PALETTE.success,
            '--c-blush': PALETTE.blush,
          } as React.CSSProperties
        }
      >
        {!isTouch ? <GlowCursor /> : null}

        <motion.div
          className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-[linear-gradient(90deg,var(--c-brand),var(--c-accent),var(--c-success))]"
          style={{ scaleX: progressScaleX }}
        />

        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_10%_0%,rgba(230,0,35,0.24),transparent_55%),radial-gradient(900px_600px_at_100%_20%,rgba(255,111,0,0.18),transparent_55%),radial-gradient(900px_700px_at_40%_100%,rgba(76,175,80,0.16),transparent_55%)]" />
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:54px_54px] [background-position:-8px_-12px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
        </div>

        <SiteHeader
          onNav={(k) => onScrollTo(k)}
          brandLabel="Vitrine"
          badgeLabel="Démo e-commerce"
        />

        <main className="relative">
          <section ref={heroRef} className="relative overflow-hidden pt-24 sm:pt-28">
            <motion.div
              className="pointer-events-none absolute -top-10 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,192,203,0.35),rgba(255,192,203,0.12)_35%,transparent_70%)] blur-2xl sm:h-[620px] sm:w-[980px]"
              style={{ y: heroShift, opacity: heroOpacity, filter: heroFilter }}
            />

            <div className="mx-auto max-w-6xl px-4">
              <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--c-brand)] shadow-[0_0_0_4px_rgba(230,0,35,0.15)]" />
                    <span>Refonte UI • SEO • Google Ads • CMS</span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
                  >
                    Une expérience e-commerce{' '}
                    <span className="bg-[linear-gradient(90deg,var(--c-brand),var(--c-accent),var(--c-success))] bg-clip-text text-transparent">
                      fluide
                    </span>
                    ,{' '}
                    <span className="bg-[linear-gradient(90deg,rgba(255,255,255,0.92),rgba(255,255,255,0.55))] bg-clip-text text-transparent">
                      percutante
                    </span>{' '}
                    et prête pour la performance.
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 max-w-xl text-pretty text-base text-white/75 sm:text-lg"
                  >
                    Démo visuelle immersive: micro-interactions, parallax, sections modulaires et storytelling. L’objectif:
                    capter l’attention, améliorer la navigation, et pousser la conversion.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
                  >
                    <PrimaryButton onClick={() => onScrollTo('collections')}>
                      Découvrir les collections
                    </PrimaryButton>
                    <SecondaryButton onClick={() => onScrollTo('methode')}>
                      Voir la méthode
                    </SecondaryButton>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                      <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-2.5 ring-1 ring-white/10">
                        Navigation fluide
                      </span>
                      <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-2.5 ring-1 ring-white/10">
                        Responsive mobile
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.25 }}
                    className="mt-10 flex flex-wrap gap-2"
                  >
                    {chips.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10 hover:bg-white/7"
                      >
                        {c}
                      </span>
                    ))}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-[0_30px_120px_rgba(0,0,0,0.65)] backdrop-blur">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                      <motion.img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80"
                        alt="Sélection produits"
                        className="h-full w-full object-cover"
                        initial={{ scale: 1.05 }}
                        animate={{ scale: reduceMotion ? 1.02 : 1.0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.72))]" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-end justify-between gap-3">
                          <div>
                            <div className="text-xs text-white/65">Édition du mois</div>
                            <div className="text-lg font-semibold leading-tight">Sélection “Impact”</div>
                            <div className="mt-1 text-xs text-white/70">
                              Pièces fortes, transitions fluides, expérience premium.
                            </div>
                          </div>
                          <div className="rounded-2xl bg-white/10 px-3 py-2 text-xs text-white/80 ring-1 ring-white/15">
                            -25% sur la collection
                          </div>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      className="mt-3 grid grid-cols-3 gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.25 }}
                    >
                      {[
                        {
                          label: 'Taux de clic',
                          value: '+18%',
                          glow: 'shadow-[0_0_0_4px_rgba(230,0,35,0.10)]',
                        },
                        {
                          label: 'Conversion',
                          value: '+12%',
                          glow: 'shadow-[0_0_0_4px_rgba(255,111,0,0.10)]',
                        },
                        {
                          label: 'Panier moyen',
                          value: '+9%',
                          glow: 'shadow-[0_0_0_4px_rgba(76,175,80,0.10)]',
                        },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className={`rounded-2xl bg-black/30 p-3 ring-1 ring-white/10 backdrop-blur ${kpi.glow}`}
                        >
                          <div className="text-[11px] text-white/60">{kpi.label}</div>
                          <div className="mt-1 text-base font-semibold">{kpi.value}</div>
                        </div>
                      ))}
                    </motion.div>
                  </div>

                  <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(230,0,35,0.22),transparent_60%)] blur-2xl" />
                </motion.div>
              </div>
            </div>

            <div className="mt-12">
              <Marquee
                items={[
                  'Expérience premium',
                  'Micro-interactions',
                  'Parallax',
                  'Transition fluide',
                  'SEO-ready',
                  'Google Ads',
                  'CMS modulaire',
                  'Performance',
                ]}
              />
            </div>
          </section>

          <section id="collections" className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-18">
            <SectionHeading
              kicker="Collections"
              title="Un catalogue qui donne envie de scroller"
              subtitle="Cartes immersives, hover précis, et détails qui font “WAOUH” — sans logique métier."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                  transition={{ duration: 0.55, delay: clamp(idx * 0.05, 0, 0.2), ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </section>

          <section id="methode" className="relative overflow-hidden border-y border-white/10 bg-white/[0.03]">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:py-18">
              <SectionHeading
                kicker="Méthode"
                title="Une refonte orientée impact"
                subtitle="Une page qui raconte, rassure et guide: ergonomie, visibilité, et performance marketing."
              />

              <div className="mt-8 grid gap-4 lg:grid-cols-3">
                {highlights.map((h, idx) => (
                  <motion.div
                    key={h.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                    transition={{ duration: 0.6, delay: clamp(idx * 0.06, 0, 0.22), ease: [0.22, 1, 0.36, 1] }}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/7 to-white/4 p-6 backdrop-blur"
                  >
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-[rgba(230,0,35,0.18)] blur-2xl" />
                      <div className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-[rgba(255,111,0,0.14)] blur-2xl" />
                    </div>

                    <div className="relative">
                      <div className="flex items-start justify-between gap-4">
                        <div className="text-lg font-semibold tracking-tight">{h.title}</div>
                        <div className="rounded-2xl bg-black/30 px-2.5 py-1 text-xs text-white/70 ring-1 ring-white/10">
                          Étape {idx + 1}
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">{h.desc}</p>

                      <div className="mt-5 flex items-center gap-2 text-xs text-white/60">
                        <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-2.5 ring-1 ring-white/10">
                          Lisibilité
                        </span>
                        <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-2.5 ring-1 ring-white/10">
                          Acquisition
                        </span>
                        <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-2.5 ring-1 ring-white/10">
                          Confiance
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/30 p-6 backdrop-blur"
                >
                  <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_20%_0%,rgba(76,175,80,0.20),transparent_55%),radial-gradient(circle_at_100%_50%,rgba(255,111,0,0.18),transparent_55%)]" />
                  <div className="relative">
                    <div className="text-sm font-semibold text-white/90">Panneau “campagnes” (mock)</div>
                    <p className="mt-2 text-sm text-white/70">
                      Un aperçu visuel des performances — idéal pour rassurer et donner un angle “data” sans backend.
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {[
                        { label: 'Impressions', value: '1,2 M', bar: 92, c: 'rgba(230,0,35,0.9)' },
                        { label: 'Clics', value: '84 k', bar: 76, c: 'rgba(255,111,0,0.9)' },
                        { label: 'ROAS', value: '4,1×', bar: 68, c: 'rgba(76,175,80,0.9)' },
                      ].map((m) => (
                        <div key={m.label} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                          <div className="text-[11px] text-white/60">{m.label}</div>
                          <div className="mt-1 text-lg font-semibold">{m.value}</div>
                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/30 ring-1 ring-white/10">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ width: `${m.bar}%`, backgroundColor: m.c }}
                              initial={{ width: '0%' }}
                              whileInView={{ width: `${m.bar}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                  transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/6 to-white/3 p-6 backdrop-blur"
                >
                  <div className="text-sm font-semibold text-white/90">Bloc éditorial</div>
                  <p className="mt-2 text-sm text-white/70">
                    Un espace CMS pour publier: conseils, sélection, nouveautés, et mise en avant des collections.
                  </p>

                  <div className="mt-5 space-y-3">
                    {[
                      {
                        t: 'Les 7 détails UX qui font grimper la conversion',
                        d: 'Hiérarchie, micro-animations, et vitesse perçue.',
                      },
                      {
                        t: 'Google Ads: aligner créas et landing',
                        d: 'Cohérence visuelle et promesse claire.',
                      },
                      {
                        t: 'SEO: contenus utiles, structure propre',
                        d: 'Sections modulaires, texte lisible, performance.',
                      },
                    ].map((a) => (
                      <button
                        key={a.t}
                        type="button"
                        className="group w-full rounded-2xl bg-black/25 p-4 text-left ring-1 ring-white/10 transition hover:bg-black/35"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold text-white/90 transition group-hover:text-white">
                              {a.t}
                            </div>
                            <div className="mt-1 text-xs text-white/60">{a.d}</div>
                          </div>
                          <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-xl bg-white/5 text-white/70 ring-1 ring-white/10 transition group-hover:bg-white/10">
                            ↗
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <section id="confiance" className="mx-auto max-w-6xl px-4 py-14 sm:py-18">
            <SectionHeading
              kicker="Confiance"
              title="Un footer qui clôture en beauté"
              subtitle="Mentions, réseaux, liens utiles et micro-interactions: la finition fait toute la différence."
            />

            <div className="mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="text-sm font-semibold text-white/90">Visuel campagne</div>
                <p className="mt-2 text-sm text-white/70">
                  Une accroche simple, une offre claire, et un visuel premium — idéal pour aligner Ads et landing.
                </p>
                <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1520975958225-9f2b3f5cfb47?auto=format&fit=crop&w=1600&q=80"
                    alt="Campagne publicitaire"
                    className="h-48 w-full object-cover sm:h-56"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/7 to-white/4 p-6 backdrop-blur"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white/90">CTA final</div>
                    <p className="mt-2 max-w-lg text-sm text-white/70">
                      Une page d’accueil qui peut servir de base pour une refonte complète: navigation, sections, et feeling haut de gamme.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <PrimaryButton onClick={() => onScrollTo('collections')}>Revenir au catalogue</PrimaryButton>
                    <SecondaryButton onClick={() => onScrollTo('top')}>Haut de page</SecondaryButton>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    { k: 'Compatibilité', v: 'Multi-navigateurs' },
                    { k: 'Sécurité', v: 'Bonne hygiène front' },
                    { k: 'Vitesse', v: 'Chargement perçu' },
                  ].map((x) => (
                    <div key={x.k} className="rounded-2xl bg-black/25 p-4 ring-1 ring-white/10">
                      <div className="text-[11px] text-white/60">{x.k}</div>
                      <div className="mt-1 text-sm font-semibold">{x.v}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <SiteFooter onNav={(k) => onScrollTo(k)} />
      </div>
    </MotionConfig>
  );
}

