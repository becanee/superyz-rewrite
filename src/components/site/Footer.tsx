import { LogoMark } from "./icons";
import { CONTACT } from "./contact";

const NAV = [
  { href: "#layanan", label: "Layanan" },
  { href: "#contoh", label: "Contoh" },
  { href: "#proses", label: "Proses" },
  { href: "#harga", label: "Harga" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontak", label: "Kontak" },
];

/**
 * Footer: three real link groups (navigation, contact, hours) instead of the
 * four-template-column default. The oversized wordmark is a brand plate, set in
 * the ink colour at low opacity so it reads as a watermark, not decoration.
 */
export function Footer() {
  return (
    <footer className="bg-[var(--night)] text-white">
      <div className="site-container py-14">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a href="/" aria-label="superYZ, kembali ke beranda" className="inline-flex items-center gap-2.5">
              <LogoMark />
              <span className="text-[17px] font-semibold tracking-[-0.02em] text-white">
                superYZ
              </span>
            </a>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-white/50">
              Website profil untuk personal, UMKM, dan bisnis lokal. Disusun
              rapi, cepat, dan siap dipakai untuk meningkatkan kepercayaan calon
              klien.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="index-num text-[10px] uppercase tracking-[0.18em] text-white/55">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/60">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="index-num text-[10px] uppercase tracking-[0.18em] text-white/55">
              Kontak
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/60">
              <li>
                <a href="#kontak" className="transition-colors hover:text-white">
                  Form konsultasi
                </a>
              </li>
              <li>{CONTACT.location}</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="index-num text-[10px] uppercase tracking-[0.18em] text-white/55">
              Jam kerja
            </p>
            <p className="mt-4 text-[14px] text-white/60">{CONTACT.businessHours}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 superYZ. Semua hak dilindungi.</p>
          <p>Dibuat untuk bisnis yang ingin terlihat lebih serius.</p>
        </div>
      </div>

      <div aria-hidden="true" className="overflow-hidden px-5 pb-4 sm:px-8">
        <p className="select-none text-[17vw] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.05]">
          superYZ
        </p>
      </div>
    </footer>
  );
}
