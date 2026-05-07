import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
};

export function PrimaryButton({ children, onClick }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[linear-gradient(90deg,var(--c-brand),var(--c-accent),var(--c-success))] px-5 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(230,0,35,0.22)] ring-1 ring-white/10 transition hover:brightness-110 active:brightness-95"
    >
      <span className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <span className="absolute -left-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-white/25 blur-2xl" />
      </span>
      <span className="relative">{children}</span>
      <span className="relative text-white/85">→</span>
    </button>
  );
}

export function SecondaryButton({ children, onClick }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-white/5 px-5 text-sm font-semibold text-white/90 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/8 hover:text-white active:bg-white/6"
    >
      <span>{children}</span>
      <span className="text-white/70">↗</span>
    </button>
  );
}

