import { Reveal } from "./motion";

/**
 * Section shell: 1200px container.
 * `decor` renders as a sibling before the relative container so decoration
 * paints behind all content.
 */
export function Section({
  id,
  className = "",
  containerClassName = "",
  tone = "paper",
  decor,
  children,
}: {
  id?: string;
  className?: string;
  containerClassName?: string;
  tone?: "paper" | "dark";
  decor?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`site-section ${tone === "dark" ? "tone-dark" : "tone-paper"} ${className}`.trim()}
    >
      {decor}
      <div className={`site-container relative ${containerClassName}`.trim()}>
        {children}
      </div>
    </section>
  );
}

/**
 * Measure rule: the identity motif. A hairline with a tick and a section index.
 * Reason: the product sells precision, so every section opens like a spec sheet.
 */
export function MeasureRule({
  index,
  label,
  tone = "paper",
}: {
  index: string;
  label: string;
  tone?: "paper" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="flex items-center gap-4">
      <span
        aria-hidden="true"
        className="h-2.5 w-px bg-[var(--accent)]"
      />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.2em] ${
          dark ? "text-white/45" : "text-neutral-500"
        }`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`h-px flex-1 ${dark ? "bg-white/15" : "bg-neutral-300"}`}
      />
      <span
        className={`font-mono text-[11px] tabular-nums ${
          dark ? "text-white/35" : "text-neutral-400"
        }`}
      >
        {index}
      </span>
    </div>
  );
}

/**
 * Section heading block. Composition is controlled by `layout`:
 *  - "split":  heading left, lede right (sections with a long lede)
 *  - "stack":  heading above, lede narrower (sections that need vertical flow)
 *  - "narrow": heading only, kept short
 */
export function SectionIntro({
  index,
  eyebrow,
  title,
  lead,
  tone = "paper",
  layout = "split",
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  tone?: "paper" | "dark";
  layout?: "split" | "stack" | "narrow";
}) {
  const dark = tone === "dark";
  const headingClass = `mt-6 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl ${
    dark ? "text-white" : "text-neutral-950"
  }`;
  const leadClass = `text-sm leading-relaxed ${
    dark ? "text-white/55" : "text-neutral-600"
  }`;

  return (
    <div>
      <MeasureRule index={index} label={eyebrow} tone={tone} />

      {layout === "split" ? (
        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <h2 className={headingClass}>{title}</h2>
          {lead ? <p className={`${leadClass} max-w-xs md:justify-self-end`}>{lead}</p> : null}
        </div>
      ) : (
        <div className="mt-8">
          <h2 className={headingClass}>{title}</h2>
          {lead ? (
            <p className={`${leadClass} ${layout === "narrow" ? "mt-6 max-w-sm" : "mt-6 max-w-md"}`}>
              {lead}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}

export { Reveal };
