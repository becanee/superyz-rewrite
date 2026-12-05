"use client";

import { useRef, useState } from "react";
import { CONTACT } from "./contact";
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./Section";

/**
 * Contact block.
 *
 * The form cannot go anywhere on its own (no backend in this project), so it
 * does the one thing it can honestly do: compose the message and either open
 * WhatsApp (when CONTACT.whatsapp is configured) or copy the message to the
 * clipboard with visible confirmation. That is a real behavior, not a dead
 * button (R-26), and no phone number is invented (R-38).
 */
type Status = "idle" | "copied" | "opened" | "error";

export function Kontak() {
  const [status, setStatus] = useState<Status>("idle");
  const [draft, setDraft] = useState("");
  const fallbackRef = useRef<HTMLTextAreaElement>(null);

  function compose(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const business = String(data.get("business") || "").trim();
    const pkg = String(data.get("package") || "");
    const message = String(data.get("message") || "").trim();
    const label = CONTACT.packages.find((p) => p.value === pkg)?.label ?? "Belum dipilih";

    const lines = [
      "Halo superYZ, saya ingin mulai proyek website.",
      `Nama: ${name || "-"}`,
      `Nama bisnis: ${business || "-"}`,
      `Paket: ${label}`,
      message ? `Kebutuhan: ${message}` : "",
    ].filter(Boolean);

    return lines.join("\n");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = compose(form);

    if (CONTACT.whatsapp) {
      const url = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("opened");
      return;
    }

    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      setDraft("");
    } catch {
      /*
       * Clipboard can be blocked (permissions, insecure context, headless).
       * The fallback has to be usable: show the composed message in a selected
       * textarea so a manual copy actually works, instead of telling the user
       * to "copy manually" with nothing to copy.
       */
      setDraft(text);
      setStatus("error");
      requestAnimationFrame(() => {
        fallbackRef.current?.focus();
        fallbackRef.current?.select();
      });
    }
  }

  return (
    <Section id="kontak" tone="dark" className="scroll-mt-24 overflow-hidden">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionIntro
            index="07"
            eyebrow="Mulai proyek"
            title={<>Siap punya website yang lebih meyakinkan?</>}
            lead="Ceritakan bisnis kamu. Saya bantu pilih paket dan susun struktur yang paling masuk akal, tanpa memaksakan fitur yang tidak perlu."
            tone="dark"
            layout="stack"
          />

          <Reveal className="mt-12">
            <dl className="grid gap-6 border-t border-white/10 pt-6 text-[14px] sm:grid-cols-2">
              <div>
                <dt className="text-white/55">Jam kerja</dt>
                <dd className="mt-1.5 text-white/80">{CONTACT.businessHours}</dd>
              </div>
              <div>
                <dt className="text-white/55">Lokasi</dt>
                <dd className="mt-1.5 text-white/80">{CONTACT.location}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="surface rounded-2xl p-5 sm:p-7">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-[12px] font-medium text-white/60">
                      Nama
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Nama kamu"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-[14px] text-white placeholder:text-white/50 transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="business" className="text-[12px] font-medium text-white/60">
                      Nama bisnis
                    </label>
                    <input
                      id="business"
                      name="business"
                      maxLength={80}
                      autoComplete="organization"
                      placeholder="Opsional"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-[14px] text-white placeholder:text-white/50 transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="package" className="text-[12px] font-medium text-white/60">
                    Paket
                  </label>
                  <select
                    id="package"
                    name="package"
                    defaultValue="bisnis"
                    className="mt-2 w-full appearance-none rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-[14px] text-white transition-colors focus:border-[var(--accent)] focus:outline-none"
                  >
                    {CONTACT.packages.map((pkg) => (
                      <option key={pkg.value} value={pkg.value} className="bg-[#131313]">
                        {pkg.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="text-[12px] font-medium text-white/60">
                    Ceritakan kebutuhanmu
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder="Contoh: butuh website profil untuk klinik, sudah punya logo."
                    className="mt-2 w-full resize-none rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-[14px] text-white placeholder:text-white/50 transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[var(--accent)] px-6 text-[15px] font-medium text-neutral-950 transition-colors hover:bg-[var(--accent-press)]"
                >
                  {CONTACT.whatsapp ? "Kirim lewat WhatsApp" : "Salin pesan konsultasi"}
                </button>

                <p aria-live="polite" className="text-[12px] leading-relaxed">
                  {status === "copied" ? (
                    <span className="text-[var(--accent)]">
                      Pesan sudah disalin. Tempel di chat WhatsApp untuk mengirim.
                    </span>
                  ) : status === "opened" ? (
                    <span className="text-[var(--accent)]">
                      WhatsApp dibuka di tab baru dengan pesan yang sudah terisi.
                    </span>
                  ) : status === "error" ? (
                    <span className="text-white/70">
                      Tidak bisa menyalin otomatis. Teks di bawah sudah tersorot,
                      salin dengan Ctrl+C lalu tempel di WhatsApp.
                    </span>
                  ) : (
                    <span className="text-white/55">
                      {CONTACT.whatsapp
                        ? "Dengan mengirim, kamu diarahkan ke WhatsApp dengan pesan yang sudah terisi."
                        : "Isian di atas dirangkai jadi pesan konsultasi, lalu disalin ke papan klip."}
                    </span>
                  )}
                </p>

                {status === "error" && draft ? (
                  <textarea
                    ref={fallbackRef}
                    readOnly
                    value={draft}
                    aria-label="Pesan konsultasi untuk disalin"
                    className="w-full resize-none rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-[13px] leading-relaxed text-white"
                    rows={6}
                  />
                ) : null}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
