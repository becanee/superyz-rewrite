import { Reveal, RevealGroup, RevealItem } from "./motion";
import { Section, SectionIntro } from "./Section";

/**
 * Offset reason rail (RHYTHM 3): large numerals, asymmetrical column widths,
 * no card grid. Reasons are qualitative, so they read as a list of claims with
 * a short justification each, not as features to compare at a glance.
 */
const REASONS = [
  {
    index: "01",
    title: "Desain yang tidak generik",
    body: "Setiap website disusun mengikuti karakter bisnis kamu, bukan template yang sama untuk semua orang.",
  },
  {
    index: "02",
    title: "Fokus pada kepercayaan",
    body: "Struktur halaman, copywriting, dan bukti sosial diarahkan supaya calon klien yakin sebelum menghubungi.",
  },
  {
    index: "03",
    title: "Cepat dan ringan",
    body: "Dibangun dengan teknologi modern, ringan di HP, dan mudah dibuka dari mana saja.",
  },
  {
    index: "04",
    title: "Mudah dihubungi",
    body: "Tombol WhatsApp dan form kontak diletakkan di titik yang paling mungkin mendatangkan pesan.",
  },
];

export function Kenapa() {
  return (
    <Section
      className="border-y border-[var(--line)] bg-[var(--paper-raised)]"
      tone="paper"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionIntro
            index="02"
            eyebrow="Kenapa superYZ"
            title={
              <>
                Dibuat untuk dipakai, bukan sekadar dipamerkan.
              </>
            }
            layout="stack"
          />
        </div>

        <div className="lg:col-span-7">
          <RevealGroup className="border-t border-[var(--line)]">
            {REASONS.map((reason) => (
              <RevealItem key={reason.index}>
                <div className="grid grid-cols-[3rem_1fr] gap-5 border-b border-[var(--line)] py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-8">
                  <span className="index-num pt-1 text-[13px] text-neutral-600">
                    {reason.index}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-neutral-950">
                      {reason.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-neutral-600">
                      {reason.body}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
