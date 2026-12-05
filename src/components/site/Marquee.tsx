import { DrawRule, Reveal } from "./motion";

/**
 * Audience list. Previously an endless marquee (R-19: perpetual loops are noise
 * and the content is finite). Now it wraps statically: the whole set is readable
 * at a glance, which is the actual job of this strip.
 */
const AUDIENCES = [
  "Personal branding",
  "UMKM",
  "Klinik",
  "Kafe",
  "Studio",
  "Properti",
  "Pendidikan",
  "Jasa profesional",
];

export function Marquee() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper-raised)]">
      <div className="site-container py-10">
        <Reveal>
          <p className="index-num text-[11px] uppercase tracking-[0.2em] text-neutral-600">
            Cocok untuk
          </p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            {AUDIENCES.map((label, index) => (
              <li key={label} className="flex items-center gap-3">
                <span className="text-[15px] font-medium text-neutral-700">
                  {label}
                </span>
                {index < AUDIENCES.length - 1 ? (
                  <span aria-hidden="true" className="h-3 w-px bg-neutral-300" />
                ) : null}
              </li>
            ))}
          </ul>
        </Reveal>
        <DrawRule className="mt-8" />
      </div>
    </section>
  );
}
