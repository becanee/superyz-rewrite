"use client";

import { motion, useReducedMotion } from "motion/react";
import { SpotlightCard } from "./motion";

/**
 * Hero composition differs from the common "badge + centered headline + two CTAs"
 * template on purpose (RHYTHM 3): headline left, a factual spec column right.
 *
 * "Modern and fancy" here means the type and the entrance, not more decoration:
 * a slow per-line rise (each line is its own reading beat), a ruled spec column,
 * and one amber wash at the bottom edge that separates the hero from the paper
 * sections below. No grid, no orb, no badge pill.
 */
const FACTS = [
  { label: "Rata-rata pengerjaan", value: "3–7 hari" },
  { label: "Termasuk di paket", value: "Hosting + domain" },
  { label: "Mulai dari", value: "Rp200rb" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay },
  });

  return (
    <section className="relative isolate overflow-hidden bg-[var(--night)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46vh] bg-[radial-gradient(58%_100%_at_50%_100%,rgba(255,212,0,0.17),rgba(255,212,0,0)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent"
      />

      <div className="site-container relative flex min-h-[100svh] flex-col justify-center pb-24 pt-32 sm:pt-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <motion.p
              {...rise(0.05)}
              className="index-num text-[11px] uppercase tracking-[0.22em] text-white/55"
            >
              Website profil untuk bisnis yang serius
            </motion.p>

            <h1 className="mt-6 text-[clamp(2.75rem,7.2vw,5.25rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-balance">
              <motion.span {...rise(0.14)} className="block">
                Website profil
              </motion.span>
              <motion.span {...rise(0.2)} className="block">
                yang bikin bisnis
              </motion.span>
              <motion.span {...rise(0.26)} className="block">
                kamu <span className="text-[var(--accent)]">dipercaya.</span>
              </motion.span>
            </h1>

            <motion.p
              {...rise(0.34)}
              className="mt-8 max-w-lg text-base leading-relaxed text-white/60"
            >
              Website profil untuk personal, UMKM, dan bisnis lokal. Disusun
              rapi, cepat dibuka, dan dirancang supaya calon klien percaya
              sebelum menghubungi kamu.
            </motion.p>

            <motion.div {...rise(0.4)} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#kontak"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 text-[15px] font-medium text-neutral-950 transition-colors hover:bg-[var(--accent-press)]"
              >
                Mulai proyek
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#harga"
                className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-[15px] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
              >
                Lihat paket
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <motion.dl
              {...rise(0.46)}
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <dt className="whitespace-nowrap text-[13px] text-white/60">{fact.label}</dt>
                  <dd className="index-num whitespace-nowrap text-[15px] font-medium text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
            <motion.p
              {...rise(0.52)}
              className="mt-4 text-[12px] leading-relaxed text-white/55"
            >
              Semua paket sudah termasuk hosting, penamaan domain, dan tampilan
              yang responsif di HP maupun desktop.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
