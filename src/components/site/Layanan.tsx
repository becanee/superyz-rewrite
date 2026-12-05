import { Reveal } from "./motion";
import { Section, SectionIntro } from "./Section";

/**
 * Asymmetric service list (RHYTHM 3). Hairline rows instead of three identical
 * cards: the three services differ in scope, so their rows read as a comparison,
 * which is the real decision the visitor makes here.
 */
const SERVICES = [
  {
    index: "01",
    title: "Landing page",
    scope: "1 halaman",
    body: "Satu halaman fokus untuk memperkenalkan jasa dan mengarahkan pengunjung ke WhatsApp.",
    detail: "Untuk promo, peluncuran, atau jasa dengan satu penawaran utama.",
  },
  {
    index: "02",
    title: "Company profile",
    scope: "3–5 halaman",
    body: "Profil bisnis lengkap: tentang, layanan, portofolio, dan kontak yang mudah dipercaya.",
    detail: "Untuk UMKM dan jasa profesional yang perlu menjelaskan layanan.",
  },
  {
    index: "03",
    title: "Portfolio & katalog",
    scope: "1–5 halaman",
    body: "Tampilkan karya atau produk dalam susunan rapi, lengkap dengan tombol pemesanan.",
    detail: "Untuk studio, kafe, dan usaha yang menjual lewat katalog.",
  },
];

export function Layanan() {
  return (
    <Section id="layanan" className="scroll-mt-24">
      <SectionIntro
        index="01"
        eyebrow="Layanan"
        title={
          <>
            Bukan sekadar tampilan.
            <br />
            Ini alat untuk dipercaya.
          </>
        }
        lead="Struktur halaman, teks, dan tombol diarahkan ke satu hal: membuat pengunjung yakin lalu menghubungi kamu."
      />

      <div className="mt-14 border-t border-[var(--line)]">
        {SERVICES.map((service) => (
          <Reveal key={service.index}>
            <div className="grid gap-4 border-b border-[var(--line)] py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <div className="md:col-span-1">
                <span className="index-num text-[12px] text-neutral-600">
                  {service.index}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-neutral-950">
                  {service.title}
                </h3>
                <p className="index-num mt-2 text-[11px] uppercase tracking-[0.18em] text-neutral-600">
                  {service.scope}
                </p>
              </div>
              <div className="md:col-span-4">
                <p className="text-[15px] leading-relaxed text-neutral-700">
                  {service.body}
                </p>
              </div>
              <div className="md:col-span-3 md:justify-self-end">
                <p className="max-w-[15rem] text-[13px] leading-relaxed text-neutral-600 md:text-right">
                  {service.detail}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[15px] leading-relaxed text-neutral-700">
            Semua paket sudah termasuk hosting, penamaan domain, dan tampilan
            yang responsif di HP maupun desktop.
          </p>
          <a
            href="#harga"
            className="inline-flex h-11 w-fit items-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Lihat paket
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
