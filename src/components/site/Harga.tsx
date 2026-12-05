import { CheckIcon } from "./icons";
import { Reveal, RevealGroup, RevealItem, DrawRule } from "./motion";
import { Section, SectionIntro } from "./Section";

/**
 * Pricing preset as stacked rows, not three equal columns with the middle tier
 * highlighted (R-05). The rows are compared by the field that actually decides
 * the choice: pages included, then hosting duration. The middle row is marked
 * because it is the vendor's stated recommendation (real, not decorative).
 */
type Plan = {
  name: string;
  price: string;
  blurb: string;
  hosting: string;
  features: string[];
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "Rp200rb",
    blurb: "Untuk personal atau usaha yang baru mulai dan butuh kehadiran online.",
    hosting: "Hosting gratis 3 bulan",
    features: [
      "1 halaman landing page",
      "Desain responsif",
      "Penamaan domain",
      "Tombol WhatsApp",
      "Revisi 1 kali",
    ],
  },
  {
    name: "Bisnis",
    price: "Rp249rb",
    blurb: "Pilihan seimbang untuk UMKM dan jasa profesional.",
    hosting: "Hosting gratis 5 bulan",
    features: [
      "Hingga 3 halaman",
      "Desain responsif",
      "Penamaan domain",
      "Form kontak + WhatsApp",
      "SEO dasar",
      "Revisi 2 kali",
    ],
    featured: true,
  },
  {
    name: "Pro",
    price: "Rp329rb",
    blurb: "Untuk bisnis yang ingin tampil lebih lengkap dan siap tumbuh.",
    hosting: "Hosting gratis 1 tahun",
    features: [
      "Hingga 5 halaman",
      "Desain responsif",
      "Penamaan domain",
      "Form kontak + WhatsApp",
      "SEO dasar + Google Analytics",
      "Revisi 3 kali",
    ],
  },
];

const INCLUDED = [
  "Desain custom mengikuti brand",
  "Tampilan rapi di HP dan desktop",
  "Struktur halaman yang mudah dipahami",
  "Panduan singkat setelah website jadi",
];

export function Harga() {
  return (
    <Section id="harga" className="scroll-mt-24">
      <SectionIntro
        index="05"
        eyebrow="Harga"
        title={
          <>
            Paket jelas.
            <br />
            Tanpa kejutan di akhir.
          </>
        }
        lead="Semua paket sudah termasuk hosting dan penamaan domain. Pilih sesuai kebutuhan, bukan sesuai bujet semata."
      />

      <div className="mt-14 border-t border-[var(--line)]">
        {PLANS.map((plan) => (
          <Reveal key={plan.name}>
            <div
              className={`grid gap-6 border-b border-[var(--line)] py-9 md:grid-cols-12 md:gap-8 ${
                plan.featured ? "relative bg-[var(--paper-raised)] md:px-6" : ""
              }`}
            >
              <div className="md:col-span-3">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-neutral-950">
                    {plan.name}
                  </h3>
                  {plan.featured ? (
                    <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-950">
                      Pilihan kami
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-[34px] font-semibold leading-none tracking-[-0.04em] text-neutral-950">
                  {plan.price}
                </p>
                <p className="mt-1.5 text-[12px] text-neutral-600">per proyek</p>
                <p className="mt-4 max-w-[16rem] text-[13px] leading-relaxed text-neutral-600">
                  {plan.blurb}
                </p>
              </div>

              <div className="md:col-span-3">
                <p className="index-num text-[10px] uppercase tracking-[0.18em] text-neutral-600">
                  Termasuk
                </p>
                <p className="mt-3 text-[14px] font-medium text-neutral-950">
                  {plan.hosting}
                </p>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2.5 text-[13px] leading-relaxed text-neutral-600"
                    >
                      <CheckIcon className="mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-6 md:flex md:items-start md:justify-end">
                <a
                  href="#kontak"
                  className={`inline-flex h-11 w-full shrink-0 items-center justify-center rounded-lg px-5 text-sm font-medium transition-colors md:w-auto ${
                    plan.featured
                      ? "bg-[var(--accent)] text-neutral-950 hover:bg-[var(--accent-press)]"
                      : "bg-neutral-950 text-white hover:bg-neutral-800"
                  }`}
                >
                  Pilih {plan.name}
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <p className="max-w-xl text-[12px] leading-relaxed text-neutral-600">
          Harga belum termasuk perpanjangan domain dan hosting setelah masa
          gratis berakhir. Biaya perpanjangan diinformasikan sebelum jatuh
          tempo.
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <p className="index-num text-[11px] uppercase tracking-[0.18em] text-neutral-600">
          Semua paket termasuk
        </p>
        <DrawRule className="mt-4" />
        <RevealGroup className="mt-6 grid gap-3 sm:grid-cols-2">
          {INCLUDED.map((item) => (
            <RevealItem key={item}>
              <p className="flex gap-2.5 text-[14px] leading-relaxed text-neutral-700">
                <CheckIcon className="mt-0.5" />
                {item}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Reveal>
    </Section>
  );
}
