import React, { useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function GlowCursor() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const state = useMemo(
    () => ({
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      raf: 0 as any,
      mounted: false,
    }),
    []
  );

  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;

    state.mounted = true;
    const onMove = (e: MouseEvent) => {
      state.tx = e.clientX;
      state.ty = e.clientY;
    };

    const tick = () => {
      if (!state.mounted) return;
      state.x = lerp(state.x, state.tx, 0.14);
      state.y = lerp(state.y, state.ty, 0.14);
      el.style.transform = `translate3d(${state.x - 220}px, ${state.y - 220}px, 0)`;
      state.raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    state.raf = requestAnimationFrame(tick);
    return () => {
      state.mounted = false;
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(state.raf);
    };
  }, [reduceMotion, state]);

  if (reduceMotion) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[440px] w-[440px] opacity-60 blur-2xl"
      style={{
        background:
          'radial-gradient(circle at 50% 50%, rgba(230,0,35,0.22), rgba(255,111,0,0.14) 35%, rgba(76,175,80,0.10) 55%, transparent 70%)',
      }}
    />
  );
}

