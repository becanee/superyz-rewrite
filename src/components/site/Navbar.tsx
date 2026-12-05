"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "./icons";

/**
 * Navigation shell: floating pill at rest, full-bleed bar once the page scrolls.
 *
 * Written reasons (R-31):
 * - Floating pill at rest: it sits above the hero like a component, not a
 *   starter bar welded to the top edge.
 * - Full-bleed on scroll: content passes underneath, so the bar needs a solid,
 *   edge-to-edge surface to stay legible. One element, two designed states.
 * - Full-bleed state uses the same 1200px gutter as the page, so the logo and
 *   CTA keep their alignment with every section below (no double inset).
 * - Reading progress on the bar's bottom edge: one long page, so "how much is
 *   left" is real orientation. Hidden until scrolling starts.
 * - Active marker: six anchors, so the visitor needs to know where they are.
 * - Mobile: a labelled "Menu" control (not a bare hamburger, R-03) opens a
 *   full-screen panel; Escape closes it, focus returns to the trigger, and the
 *   page behind is locked. Targets are 44px.
 *
 * Glass is used on this one element only (R-10 dose cap).
 */

const LINKS = [
  { id: "layanan", label: "Layanan" },
  { id: "contoh", label: "Contoh" },
  { id: "proses", label: "Proses" },
  { id: "harga", label: "Harga" },
  { id: "faq", label: "FAQ" },
  { id: "kontak", label: "Kontak" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /*
   * Active section: whichever section crosses the reading band. The visible set
   * is tracked so leaving every section (e.g. back into the hero) clears the
   * marker instead of leaving a stale one.
   */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const visible = new Set<string>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const next = LINKS.find((l) => visible.has(l.id))?.id ?? "";
        setActive(next);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  /* Solid whenever content is underneath the bar or the panel is open. */
  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        solid ? "px-0 pt-0" : "px-3 pt-3 sm:px-6 sm:pt-4"
      }`}
    >
      <div
        className={`mx-auto w-full overflow-hidden transition-[max-width,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          solid
            ? "max-w-full rounded-none border-x-0 border-t-0 border-b border-white/10 bg-[#0a0a0a]/92 shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.07)] backdrop-blur-xl"
            : "max-w-[860px] rounded-full border border-white/[0.1] bg-white/[0.04] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-lg"
        }`}
      >
        {/* One padding system for both states: the page gutter. */}
        <div
          className={`mx-auto grid w-full max-w-[1200px] grid-cols-[1fr_auto] items-center gap-4 transition-[height,padding] duration-500 lg:grid-cols-[1fr_auto_1fr] ${
            solid ? "h-16 px-5 sm:px-8" : "h-[60px] px-4 sm:h-16 sm:px-5"
          }`}
        >
          <a
            href="/"
            aria-label="superYZ, kembali ke beranda"
            className="flex h-11 shrink-0 items-center gap-2.5"
          >
            <LogoMark className="size-7 sm:size-8" />
            <span className="text-[16px] font-semibold tracking-[-0.02em] text-white sm:text-[17px]">
              superYZ
            </span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center justify-center gap-0.5 text-[13px] text-white/65 lg:flex"
          >
            {LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex h-9 items-center rounded-full px-3.5 transition-colors ${
                    isActive ? "text-neutral-950" : "hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-2">
            <a
              href="#kontak"
              className="hidden h-10 items-center rounded-full bg-[var(--accent)] px-5 text-[13px] font-medium text-neutral-950 transition-colors hover:bg-[var(--accent-press)] lg:inline-flex"
            >
              Mulai proyek
            </a>

            {/* Labelled control, not a bare hamburger (R-03). */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-3.5 text-[13px] font-medium text-white transition-colors hover:border-white/35 hover:bg-white/5 lg:hidden"
            >
              <span>{menuOpen ? "Tutup" : "Menu"}</span>
              <span className="relative block h-3 w-4" aria-hidden="true">
                <motion.span
                  className="absolute left-0 top-0 block h-px w-4 bg-current"
                  animate={menuOpen ? { y: 5.5, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.28, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 top-[5.5px] block h-px w-4 bg-current"
                  animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.18 }}
                />
                <motion.span
                  className="absolute left-0 top-[11px] block h-px w-4 bg-current"
                  animate={menuOpen ? { y: -5.5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.28, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Reading progress: the bar's bottom edge, only while there is page left. */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)]"
          style={{ scaleX: reduce ? 1 : progress }}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        />
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="site-menu"
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed inset-0 z-40 bg-[#060606] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="site-container flex h-full flex-col justify-between pb-10 pt-[calc(env(safe-area-inset-top)+5.5rem)]">
              <nav aria-label="Menu seluler" className="flex flex-col">
                {LINKS.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="group flex min-h-[56px] items-baseline justify-between border-b border-white/10 py-4"
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.06 + index * 0.05 }}
                  >
                    <span className="text-[28px] font-semibold tracking-[-0.03em] text-white transition-colors group-hover:text-[var(--accent)]">
                      {link.label}
                    </span>
                    <span className="index-num text-[11px] text-white/35">
                      0{index + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.36 }}
                className="space-y-4"
              >
                <a
                  href="#kontak"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-12 items-center justify-center rounded-full bg-[var(--accent)] text-[15px] font-medium text-neutral-950"
                >
                  Mulai proyek
                </a>
                <p className="text-[12px] leading-relaxed text-white/40">
                  Website profil untuk personal, UMKM, dan bisnis lokal.
                </p>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
