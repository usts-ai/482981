import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type NavKey = 'top' | 'collections' | 'methode' | 'confiance';

type Props = {
  onNav: (key: NavKey) => void;
};

function SocialIcon({ kind }: { kind: 'X' | 'IG' | 'IN' }) {
  const label = kind === 'X' ? 'Réseau X' : kind === 'IG' ? 'Instagram' : 'LinkedIn';
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-sm font-semibold text-white/80 ring-1 ring-white/10">
      <span className="sr-only">{label}</span>
      {kind}
    </span>
  );
}

export function SiteFooter({ onNav }: Props) {
  const reduceMotion = useReducedMotion();
  const groups = useMemo(
    () => [
      {
        title: 'Découvrir',
        links: [
          { k: 'collections' as const, label: 'Collections' },
          { k: 'methode' as const, label: 'Méthode' },
          { k: 'confiance' as const, label: 'Confiance' },
        ],
      },
      {
        title: 'Ressources',
        links: [
          { k: 'top' as const, label: 'Haut de page' },
          { k: 'methode' as const, label: 'Optimisation SEO (mock)' },
          { k: 'methode' as const, label: 'Campagnes Google Ads (mock)' },
        ],
      },
      {
        title: 'Légal',
        links: [
          { k: 'confiance' as const, label: 'Mentions légales' },
          { k: 'confiance' as const, label: 'Politique de confidentialité' },
          { k: 'confiance' as const, label: 'Préférences cookies' },
        ],
      },
    ],
    []
  );

  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/5 text-sm font-semibold ring-1 ring-white/10">
                V
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight">Vitrine Atelier</div>
                <div className="text-xs text-white/60">Démo e-commerce — sans backend</div>
              </div>
            </div>

            <p className="mt-4 max-w-lg text-sm text-white/70">
              Un footer dynamique, interactif, et lisible sur mobile. Micro-interactions au survol, structure claire, et
              finition premium.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {(['X', 'IG', 'IN'] as const).map((k) => (
                <motion.button
                  key={k}
                  type="button"
                  whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  onClick={() => onNav('confiance')}
                  className="group"
                >
                  <div className="relative">
                    <div className="absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(230,0,35,0.30),transparent_60%)]" />
                    <div className="relative">
                      <SocialIcon kind={k} />
                    </div>
                  </div>
                </motion.button>
              ))}
              <span className="text-xs text-white/50">Réseaux (mock)</span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {groups.map((g) => (
              <div key={g.title}>
                <div className="text-xs font-semibold text-white/80">{g.title}</div>
                <div className="mt-3 space-y-2">
                  {g.links.map((l) => (
                    <button
                      key={l.label}
                      type="button"
                      onClick={() => onNav(l.k)}
                      className="group flex w-full items-center justify-between rounded-xl bg-white/0 py-2 text-left text-sm text-white/65 transition hover:text-white"
                    >
                      <span className="relative">
                        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-white/50 transition-all duration-300 group-hover:w-full" />
                        {l.label}
                      </span>
                      <span className="text-white/40 transition group-hover:text-white/70">→</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Vitrine Atelier. Tous droits réservés.</div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-7 items-center rounded-full bg-white/5 px-3 ring-1 ring-white/10">
              Responsive mobile
            </span>
            <span className="inline-flex h-7 items-center rounded-full bg-white/5 px-3 ring-1 ring-white/10">
              Animations modernes
            </span>
            <span className="inline-flex h-7 items-center rounded-full bg-white/5 px-3 ring-1 ring-white/10">
              Contenu en français
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

