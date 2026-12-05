"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { PlusIcon } from "./icons";
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./Section";

/**
 * Accordion with a controlled open item.
 *
 * Reason: native <details> snaps open with no transition and cannot stagger the
 * answer. Height animation shows the answer growing out of the question it
 * belongs to (MOTION 2). The trigger stays a real <button> with aria-expanded
 * and aria-controls (R-39), so keyboard and screen readers keep the semantics
 * they would have had with <details>.
 *
 * Questions are the client's own, nothing invented (R-28).
 */
const FAQS = [
  {
    q: "Berapa lama pengerjaan website?",
    a: "Rata-rata 3–7 hari kerja setelah materi (teks, foto, logo) lengkap. Untuk paket yang lebih lengkap bisa sedikit lebih lama.",
  },
  {
    q: "Apakah domain dan hosting sudah termasuk?",
    a: "Ya. Setiap paket sudah termasuk penamaan domain dan hosting gratis sesuai durasi paket. Perpanjangan setelah masa gratis menjadi tanggung jawab pemilik website.",
  },
  {
    q: "Apakah saya harus menyiapkan teks dan foto?",
    a: "Sebaiknya iya, supaya hasilnya sesuai bisnis kamu. Kalau belum ada, saya bisa bantu menyusun teks dasar dan memilih foto yang cocok.",
  },
  {
    q: "Bisa revisi berapa kali?",
    a: "Revisi mengikuti paket: Starter 1 kali, Bisnis 2 kali, dan Pro 3 kali. Revisi mencakup penyesuaian teks, warna, dan susunan, bukan ganti konsep total.",
  },
  {
    q: "Bagaimana cara pembayarannya?",
    a: "Pembayaran dibagi dua: 50% saat mulai dan 50% setelah website selesai sebelum dipublikasikan. Bisa transfer bank atau e-wallet.",
  },
  {
    q: "Apakah website bisa saya kelola sendiri?",
    a: "Bisa. Setelah selesai, kamu mendapat panduan singkat untuk mengubah teks dan gambar dasar. Untuk perubahan besar, bisa minta bantuan lagi.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function FAQ() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      id="faq"
      className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--paper-raised)]"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionIntro
            index="06"
            eyebrow="FAQ"
            title={<>Hal yang biasanya ditanyakan.</>}
            layout="stack"
          />
          <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-neutral-600">
            Masih ada yang belum terjawab? Langsung tanya lewat form di bawah.
          </p>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <div className="border-t border-[var(--line)]">
              {FAQS.map((faq, index) => {
                const isOpen = open === index;
                return (
                  <div key={faq.q} className="border-b border-[var(--line)]">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        className="group flex w-full items-start justify-between gap-6 py-5 text-left"
                      >
                        <span className="text-[15px] font-medium tracking-[-0.01em] text-neutral-950 transition-colors group-hover:text-neutral-600">
                          {faq.q}
                        </span>
                        <motion.span
                          aria-hidden="true"
                          className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-neutral-300 text-neutral-500 transition-colors group-hover:border-neutral-400"
                          animate={reduce ? undefined : { rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <PlusIcon className="size-3.5" />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="answer"
                          id={`faq-answer-${index}`}
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduce ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-xl pb-5 pr-10 text-[14px] leading-relaxed text-neutral-600">
                            {faq.a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
