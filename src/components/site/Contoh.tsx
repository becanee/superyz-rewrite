"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { MockBrowser } from "./MockBrowser";
import { Reveal, SpotlightCard } from "./motion";
import { Section, SectionIntro } from "./Section";

/**
 * Interactive specimen picker.
 *
 * Reason (R-31): four designs at equal size invite a skim, but the visitor's
 * real question is "which one fits my business?". A picker lets them hold one
 * option at a time and read it, which is the decision they came for.
 *
 * Implementation note: this is an honest toggle group of buttons (aria-pressed),
 * not the ARIA tab pattern, because a tablist owes arrow-key navigation and
 * roving tabindex (R-39). Buttons + a polite live region is the correct
 * semantics for "pick one to preview".
 *
 * The caveat stays visible in the lede: these are design-direction mockups, not
 * client work (R-38).
 */
const DESIGNS = [
  {
    id: "landing",
    url: "landing.superyz.com",
    badge: "1 halaman",
    title: "Landing Page",
    body: "Satu halaman fokus untuk memperkenalkan produk atau jasa dan mengarahkan pengunjung ke WhatsApp.",
    fits: "Cocok untuk promo, peluncuran, atau jasa dengan satu penawaran utama.",
    tone: "light" as const,
    frame: "amber" as const,
  },
  {
    id: "company",
    url: "company.superyz.com",
    badge: "3–5 halaman",
    title: "Company Profile",
    body: "Profil bisnis lengkap: tentang, layanan, portofolio, dan kontak.",
    fits: "Cocok untuk UMKM dan jasa profesional yang perlu menjelaskan layanan.",
    tone: "dark" as const,
    frame: "ink" as const,
  },
  {
    id: "personal",
    url: "personal.superyz.com",
    badge: "Personal branding",
    title: "Portfolio Personal",
    body: "Karya, pengalaman, dan keahlian kamu dalam satu website yang mudah dibagikan.",
    fits: "Cocok untuk freelancer, kreator, dan profil profesional.",
    tone: "light" as const,
    frame: "emerald" as const,
  },
  {
    id: "catalog",
    url: "catalog.superyz.com",
    badge: "Produk & layanan",
    title: "Katalog Usaha",
    body: "Daftar produk dengan foto, deskripsi, dan tombol pesanan langsung ke WhatsApp.",
    fits: "Cocok untuk toko, kafe, dan usaha yang menjual lewat katalog.",
    tone: "light" as const,
    frame: "sky" as const,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Contoh() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(DESIGNS[0].id);
  const design = DESIGNS.find((d) => d.id === active) ?? DESIGNS[0];

  return (
    <Section id="contoh" className="scroll-mt-24">
      <SectionIntro
        index="03"
        eyebrow="Contoh arah desain"
        title={
          <>
            Bentuk website yang
            <br />
            bisa kamu pesan.
          </>
        }
        lead="Ini mockup arah desain, bukan hasil kerja klien. Portofolio asli ditambahkan setelah proyek pertama selesai."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="border-t border-[var(--line)]">
              {DESIGNS.map((item, index) => {
                const isActive = item.id === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(item.id)}
                    className="group relative flex w-full items-start gap-4 border-b border-[var(--line)] py-5 text-left"
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="specimen-marker"
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[2px] bg-[var(--accent)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <span
                      className={`index-num pt-0.5 text-[11px] transition-colors ${
                        isActive ? "text-neutral-950" : "text-neutral-500"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block text-[17px] font-semibold tracking-[-0.02em] transition-colors ${
                          isActive
                            ? "text-neutral-950"
                            : "text-neutral-600 group-hover:text-neutral-950"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[12px] text-neutral-600">
                        {item.badge}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <SpotlightCard className="surface rounded-2xl p-4 sm:p-6">
              <div aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={design.id}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <MockBrowser
                      url={design.url}
                      tone={design.tone}
                      frame={design.frame}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="index-num text-[10px] uppercase tracking-[0.18em] text-neutral-600">
                      {design.badge}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-neutral-950">
                      {design.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[14px] leading-relaxed text-neutral-700">
                      {design.body}
                    </p>
                    <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-neutral-600">
                      {design.fits}
                    </p>
                  </div>
                  <a
                    href="#kontak"
                    className="inline-flex h-10 shrink-0 items-center rounded-full bg-neutral-950 px-4 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    Tanya paket ini
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
