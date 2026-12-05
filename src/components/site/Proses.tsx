"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { RevealGroup, RevealItem } from "./motion";
import { Section, SectionIntro } from "./Section";

/**
 * Dark band with a connected timeline. The rule draws with scroll progress
 * because the sequence itself is the content (MOTION 2, R-19): four steps only
 * make sense in order. Nothing loops.
 */
const STEPS = [
  {
    index: "01",
    title: "Diskusi singkat",
    body: "Kamu cerita soal bisnis, target klien, dan website seperti apa yang dibutuhkan. Tidak perlu istilah teknis.",
  },
  {
    index: "02",
    title: "Arah desain",
    body: "Saya susun struktur halaman dan arah visual. Kamu lihat dulu sebelum masuk ke pembuatan.",
  },
  {
    index: "03",
    title: "Pengerjaan",
    body: "Website dibangun, lalu kamu bisa memberi masukan. Revisi sesuai paket yang dipilih.",
  },
  {
    index: "04",
    title: "Online",
    body: "Website dipasang di domain dan hosting, dicek di HP maupun desktop, lalu siap dibagikan.",
  },
];

export function Proses() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 78%", "end 60%"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="proses" tone="dark" className="scroll-mt-24 overflow-hidden">
      <SectionIntro
        index="04"
        eyebrow="Proses"
        title={
          <>
            Dari obrolan singkat
            <br />
            sampai online.
          </>
        }
        lead="Tidak perlu paham teknis. Kamu cukup cerita soal bisnis dan target kliennya."
        tone="dark"
      />

      <div ref={track} className="relative mt-16">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[7px] hidden h-px overflow-hidden bg-white/12 lg:block"
        >
          <motion.div
            className="h-px origin-left bg-[var(--accent)]/70"
            style={reduce ? { scaleX: 1 } : { scaleX }}
          />
        </div>

        <RevealGroup className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step) => (
            <RevealItem key={step.index}>
              <div className="relative lg:pt-8">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[3px] hidden size-2 rounded-full bg-[var(--accent)] lg:block"
                />
                <span className="index-num text-[12px] text-[var(--accent)]">
                  {step.index}
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/50">
                  {step.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
