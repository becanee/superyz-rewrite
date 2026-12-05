/**
 * Specimen frame for the design-direction previews. This is a labelled mockup
 * (not a client project): the site says so in the section lead, and the frame
 * keeps a plain browser chrome so it reads as a wireframe, not a fake screenshot.
 *
 * `tone` swaps the skeleton colours; `frame` sets the accent used on the preview.
 */
export function MockBrowser({
  url,
  tone = "light",
  frame = "amber",
}: {
  url?: string;
  tone?: "light" | "dark";
  frame?: "amber" | "ink" | "emerald" | "sky";
}) {
  const frames: Record<string, string> = {
    amber: "from-amber-200 to-amber-400",
    ink: "from-neutral-700 to-neutral-900",
    emerald: "from-emerald-200 to-emerald-400",
    sky: "from-sky-200 to-sky-400",
  };

  const dark = tone === "dark";
  const surface = dark ? "bg-neutral-950" : "bg-white";
  const heading = dark ? "bg-white/25" : "bg-neutral-900/75";
  const line = dark ? "bg-white/10" : "bg-neutral-200";
  const tile = dark ? "bg-white/5" : "bg-neutral-100";
  const chip = dark ? "border-white/15" : "border-neutral-200";
  const brand = dark ? "bg-white/20" : "bg-neutral-200";

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[#131313]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        {url ? (
          <span className="index-num ml-2.5 h-5 flex-1 rounded bg-white/5 px-2 text-[9px] leading-5 text-white/55">
            {url}
          </span>
        ) : null}
      </div>

      <div className={`bg-gradient-to-br p-3 sm:p-4 ${frames[frame]}`}>
        <div className={`rounded-lg p-3.5 sm:p-4 ${surface}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="size-4 rounded-[3px] bg-[var(--accent)]" />
              <span className={`h-1.5 w-12 rounded-full ${brand}`} />
            </div>
            <div className="hidden gap-1.5 sm:flex">
              <span className={`h-1 w-7 rounded-full ${line}`} />
              <span className={`h-1 w-7 rounded-full ${line}`} />
              <span className={`h-1 w-7 rounded-full ${line}`} />
            </div>
          </div>

          <div className="mt-5 max-w-[78%]">
            <div className={`h-2.5 w-full rounded-full ${heading}`} />
            <div className={`mt-1.5 h-2.5 w-4/5 rounded-full ${heading}`} />
            <div className={`mt-3.5 h-1.5 w-full rounded-full ${line}`} />
            <div className={`mt-1.5 h-1.5 w-3/5 rounded-full ${line}`} />
          </div>

          <div className="mt-4 flex gap-1.5">
            <span className="h-5 w-16 rounded bg-[var(--accent)]" />
            <span className={`h-5 w-12 rounded border ${chip}`} />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-1.5">
            <div className={`h-11 rounded ${tile}`} />
            <div className={`h-11 rounded ${tile}`} />
            <div className={`h-11 rounded ${tile}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
