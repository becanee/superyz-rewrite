"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * Motion primitives for the superYZ site (MOTION 2).
 *
 * Purpose, written down per fragment (R-19):
 * - Reveal: one entrance per section so content arrives with the block, not per element.
 *   It replays on every crossing (down or up), which is the requested behaviour.
 * - RevealGroup/Item: stagger only where reading order matters (steps, feature rows),
 *   also replayed on every crossing.
 * - HoverLift: physical feedback, only on surfaces that actually navigate.
 * - TimelineDraw: draws the 4-step process line along scroll progress, because the
 *   sequence is the content.
 * - Marquee stays CSS-driven (globals.css) so hover pause and reduced-motion are free.
 *
 * Everything is a no-op under prefers-reduced-motion.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

function useMotionOK() {
  return !useReducedMotion();
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ok = useMotionOK();

  if (!ok) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-18% 0px -18% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({
  children,
  className = "",
  stagger = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ok = useMotionOK();

  if (!ok) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: "-15% 0px -15% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: 0.04 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ok = useMotionOK();

  if (!ok) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Hover lift for genuinely actionable surfaces (a card that links onward). */
export function HoverLift({
  children,
  className = "",
  disabled = false,
}: {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  const ok = useMotionOK();

  if (!ok || disabled) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A horizontal rule that redraws itself each time the block enters the view. */
export function DrawRule({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const ok = useMotionOK();
  const color = tone === "dark" ? "rgba(255,255,255,0.18)" : "#d4d4d4";

  if (!ok) {
    return (
      <div
        className={className}
        style={{ height: 1, background: color }}
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.div
      className={className}
      style={{ height: 1, background: color, transformOrigin: "0% 50%" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
      aria-hidden="true"
    />
  );
}

/**
 * Surface that tracks the pointer with a soft light. Used for the specimen
 * wall: the light tells the visitor "this frame is interactive" before the
 * hover state lands, and it settles back on leave. No cursor on touch.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const sx = useSpring(x, { stiffness: 160, damping: 24 });
  const sy = useSpring(y, { stiffness: 160, damping: 24 });
  const background = useTransform(
    [sx, sy],
    ([px, py]: number[]) =>
      `radial-gradient(340px circle at ${px}% ${py}%, rgba(255,212,0,0.10), transparent 70%)`
  );

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - rect.left) / rect.width) * 100);
        y.set(((event.clientY - rect.top) / rect.height) * 100);
      }}
      onPointerLeave={() => {
        x.set(50);
        y.set(50);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
