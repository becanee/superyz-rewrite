import type { SVGProps } from "react";

/** Brand mark: the YZ tile from the client's logo, redrawn as a vector. */
export function LogoMark({
  className = "size-8",
}: {
  className?: string;
}) {
  return (
    <span
      className={`${className} inline-flex shrink-0 items-center justify-center rounded-[7px] bg-[var(--accent)]`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="size-full" fill="none">
        <path
          d="M7.6 9.6h3.5l2.3 4.1 2.3-4.1h3.5l-4 6.5v6.4h-3.6v-6.4l-4-6.5Z"
          fill="#0a0a0a"
        />
        <path
          d="M19.4 9.6h9.3v2.9h-5.7l4.5 9.9h-3.7l-4.4-9.9V9.6Z"
          fill="#0a0a0a"
        />
      </svg>
    </span>
  );
}

/** Check mark for feature lists. Size comes from the caller via className. */
export function CheckIcon({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      width="16"
      height="16"
      className={`size-4 shrink-0 ${className}`.trim()}
      {...props}
    >
      <path
        d="m4.5 10.5 3.2 3.2 7.8-7.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Chevron for the FAQ disclosure. */
export function ChevronDown({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 12 12"
      width="12"
      height="12"
      fill="none"
      className={`size-3 shrink-0 ${className}`.trim()}
      {...props}
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Plus that rotates into a cross when an accordion item opens. */
export function PlusIcon({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      className={`size-4 shrink-0 ${className}`.trim()}
      {...props}
    >
      <path
        d="M8 2.5v11M2.5 8h11"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
