import React, { useMemo, useState } from 'react';
import { motion, useMotionTemplate, useReducedMotion, useSpring } from 'framer-motion';

export type ProductTone = 'brand' | 'accent' | 'success' | 'blush';

export type Product = {
  id: string;
  name: string;
  price: number;
  badge: string;
  tone: ProductTone;
  image: string;
};

function toneToColor(t: ProductTone) {
  if (t === 'brand') return 'var(--c-brand)';
  if (t === 'accent') return 'var(--c-accent)';
  if (t === 'success') return 'var(--c-success)';
  return 'var(--c-blush)';
}

function formatPriceEUR(price: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
}

export function ProductCard({ product }: { product: Product }) {
  const reduceMotion = useReducedMotion();
  const [isHover, setIsHover] = useState(false);
  const glow = useMemo(() => toneToColor(product.tone), [product.tone]);

  const px = useSpring(0, { stiffness: 180, damping: 18, mass: 0.2 });
  const py = useSpring(0, { stiffness: 180, damping: 18, mass: 0.2 });
  const rx = useSpring(0, { stiffness: 160, damping: 18, mass: 0.2 });
  const ry = useSpring(0, { stiffness: 160, damping: 18, mass: 0.2 });

  const sheen = useMotionTemplate`radial-gradient(280px 220px at ${px}px ${py}px, rgba(255,255,255,0.22), transparent 60%)`;

  const onMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (reduceMotion) return;
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x);
    py.set(y);
    const dx = (x / rect.width - 0.5) * 2;
    const dy = (y / rect.height - 0.5) * 2;
    ry.set(dx * 6);
    rx.set(-dy * 6);
  };

  const onLeave = () => {
    setIsHover(false);
    px.set(0);
    py.set(0);
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur"
      style={
        reduceMotion
          ? undefined
          : {
              transformStyle: 'preserve-3d',
              rotateX: rx,
              rotateY: ry,
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.15 }}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -left-16 -top-16 h-44 w-44 rounded-full blur-3xl" style={{ background: glow, opacity: 0.22 }} />
        <div className="absolute -bottom-16 -right-16 h-44 w-44 rounded-full blur-3xl" style={{ background: glow, opacity: 0.18 }} />
      </div>

      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={reduceMotion ? undefined : { backgroundImage: sheen }}
      />

      <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10">
        <div className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full bg-black/45 px-2.5 py-1 text-[11px] text-white/80 ring-1 ring-white/15 backdrop-blur">
          <span className="mr-2 inline-flex h-1.5 w-1.5 rounded-full" style={{ background: glow }} />
          {product.badge}
        </div>

        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-56 w-full object-cover sm:h-64"
          initial={{ scale: 1.03 }}
          animate={{ scale: isHover && !reduceMotion ? 1.08 : 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.75))]" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">{product.name}</div>
              <div className="mt-1 text-xs text-white/65">Détails premium • Finition soignée</div>
            </div>
            <div className="rounded-2xl bg-white/10 px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur">
              {formatPriceEUR(product.price)}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          className="rounded-2xl bg-white/6 px-3 py-2 text-sm font-semibold text-white/90 ring-1 ring-white/10 transition hover:bg-white/10 active:bg-white/7"
        >
          Voir le détail
        </button>
        <button
          type="button"
          className="rounded-2xl px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:brightness-110 active:brightness-95"
          style={{ background: `linear-gradient(90deg, ${glow}, rgba(255,255,255,0.18))` }}
        >
          Ajouter (mock)
        </button>
      </div>
    </motion.div>
  );
}

