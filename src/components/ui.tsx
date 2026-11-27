"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ *
 * Business constants — verified against public listings.
 * ------------------------------------------------------------------ */
export const PHONE = "(404) 855-0672";
export const TEL = "tel:+14048550672";
export const EMAIL = "booking@cleanonscene.com";
export const LOGO = "/images/logo.png";

/* Client event queue — mirrored in window.dataLayer and window.__events. */
export function track(event: string, data: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    __events?: Record<string, unknown>[];
  };
  const payload = { event, ...data, at: new Date().toISOString() };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push(payload);
  w.__events = w.__events ?? [];
  w.__events.push(payload);
}

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ------------------------------------------------------------------ */
export function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

type RevealVariant = "rise" | "blur" | "wipe";

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "rise",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}) {
  const cls = variant === "blur" ? "reveal-blur" : "reveal";
  return (
    <div
      ref={useInView<HTMLDivElement>(0.1)}
      className={`${variant === "wipe" ? "reveal" : cls} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* Provenance marker — full source list lives at /brief. */
export function V({ where, title = "" }: { where: string; title?: string }) {
  return (
    <span
      title={title}
      className="ml-1.5 inline-block -translate-y-px align-middle font-display text-[9px] font-medium tracking-[0.08em] whitespace-nowrap text-redtext uppercase"
    >
      ▣ {where}
    </span>
  );
}

export function Unknown({ what }: { what: string }) {
  return (
    <span className="inline-block border border-dashed border-red/50 bg-red/5 px-2 py-0.5 font-display text-[9px] font-medium tracking-[0.08em] text-redtext uppercase">
      [unknown · {what}]
    </span>
  );
}

export function Eyebrow({
  children,
  tone = "ink",
}: {
  children: ReactNode;
  tone?: "ink" | "paper";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.22em] uppercase ${
        tone === "paper" ? "text-coral" : "text-redtext"
      }`}
    >
      <span className="h-px w-6 bg-current opacity-60" />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
export function Btn({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  type,
  disabled,
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
  type?: "submit" | "button";
  disabled?: boolean;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 font-display text-[13px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 ease-[cubic-bezier(.23,1,.32,1)] active:translate-y-px";
  const styles = {
    primary:
      "shine bg-red text-white shadow-[0_10px_30px_-12px_rgba(184,54,61,.75)] hover:bg-oxblood hover:shadow-[0_18px_40px_-14px_rgba(89,13,7,.7)]",
    ghost:
      "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    light:
      "border border-paper/35 text-paper hover:bg-paper hover:text-deep",
  }[variant];

  const cls = `${base} ${styles} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      className={cls}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        setP(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-red via-coral to-red"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Services", "#services"],
    ["Results", "#results"],
    ["Reviews", "#proof"],
    ["FAQ", "#faq"],
  ];

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ease-[cubic-bezier(.23,1,.32,1)] ${
        solid
          ? "border-b border-line bg-paper/85 backdrop-blur-xl supports-[backdrop-filter]:bg-paper/70"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3"
          aria-label="Every Detail — home"
        >
          <img
            src={LOGO}
            alt="Every Detail ATL logo"
            width={44}
            height={44}
            className="h-9 w-9 object-contain sm:h-11 sm:w-11"
          />
          <span className="hidden font-display text-[15px] leading-none font-semibold tracking-[-0.01em] text-ink uppercase sm:block">
            Every Detail
            <span className="mt-1 block font-display text-[9px] font-medium tracking-[0.3em] text-muted">
              ATL · Decatur
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="group relative font-display text-[12px] font-medium tracking-[0.16em] text-ink/70 uppercase transition-colors hover:text-ink"
            >
              <span>{label}</span>
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-red transition-all duration-300 ease-[cubic-bezier(.23,1,.32,1)] group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={TEL}
            onClick={() => track("call_click", { location: "nav" })}
            className="tabular hidden font-display text-[14px] font-semibold tracking-[0.04em] text-ink transition-colors hover:text-red md:block"
          >
            {PHONE}
          </a>
          <Btn
            href="#quote"
            onClick={() => track("cta_click", { location: "nav", cta: "get_price" })}
            className="!px-4 !py-2.5 !text-[11px] sm:!px-5"
          >
            Get my price
          </Btn>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/15 bg-paper/95 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-5 pb-[env(safe-area-inset-bottom)]">
        <a
          href={TEL}
          onClick={() => track("call_click", { location: "sticky_bar" })}
          className="tabular col-span-2 flex items-center justify-center gap-2 border-r border-ink/15 py-4 font-display text-[13px] font-semibold tracking-[0.08em] text-ink active:bg-paper2"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.6a1 1 0 01-.25 1z"
              fill="currentColor"
            />
          </svg>
          Call
        </a>
        <a
          href="#quote"
          onClick={() => track("cta_click", { location: "sticky_bar", cta: "get_price" })}
          className="shine col-span-3 flex items-center justify-center bg-red py-4 font-display text-[13px] font-semibold tracking-[0.1em] text-white uppercase active:bg-oxblood"
        >
          Get my exact price
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function Marquee({
  items,
  duration = 40,
  tone = "ink",
}: {
  items: string[];
  duration?: number;
  tone?: "ink" | "paper";
}) {
  const doubled = [...items, ...items];
  return (
    <div
      className={`marquee-host relative overflow-hidden border-y ${
        tone === "paper" ? "border-paper/15 bg-deep" : "border-line bg-paper2"
      }`}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div className="marquee-track py-4">
        {doubled.map((it, i) => (
          <span
            key={`${it}-${i}`}
            className={`flex items-center gap-6 px-6 font-display text-[13px] font-medium tracking-[0.2em] whitespace-nowrap uppercase ${
              tone === "paper" ? "text-paper/75" : "text-ink/65"
            }`}
          >
            {it}
            <span className="text-coral" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function Counter({
  to,
  decimals = 0,
  suffix = "",
  prefix = "",
  duration = 1600,
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setVal(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setVal(to * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular">
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * Before / after comparison slider — pointer + keyboard accessible.
 * ------------------------------------------------------------------ */
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const id = useId();

  const setFromClientX = useCallback((clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width === 0) return;
    const next = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, next)));
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      e.preventDefault();
      setFromClientX(e.clientX);
    };
    const up = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [setFromClientX]);

  return (
    <div className="relative">
      <div
        ref={boxRef}
        className="relative aspect-[3/2] w-full cursor-ew-resize overflow-hidden rounded-[6px] bg-deep select-none"
        style={{ "--pos": `${pos}%` } as CSSProperties}
        onPointerDown={(e) => {
          dragging.current = true;
          setFromClientX(e.clientX);
        }}
      >
        <img
          src={after}
          alt={afterAlt}
          loading="lazy"
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <img
          src={before}
          alt={beforeAlt}
          loading="lazy"
          width={1536}
          height={1024}
          className="ba-clip absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* divider */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-px bg-paper/90 shadow-[0_0_18px_rgba(0,0,0,.5)]"
          style={{ left: `${pos}%` }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${pos}%` }}
          aria-hidden
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-paper bg-red text-white shadow-[0_8px_24px_rgba(0,0,0,.45)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6L4 12l5 6M15 6l5 6-5 6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-deep/75 px-3 py-1 font-display text-[10px] font-semibold tracking-[0.18em] text-paper uppercase backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full bg-red px-3 py-1 font-display text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
          After
        </span>

        <label htmlFor={id} className="sr-only">
          Drag to compare before and after
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          className="ba-range absolute inset-0 z-30 h-full w-full opacity-0"
        />
      </div>
      <p className="mt-3 font-display text-[11px] tracking-[0.18em] text-muted uppercase">
        Drag the handle — or use arrow keys — to compare
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export type Quote = { n: string; quote: string; who: string };

export function Carousel({ quotes }: { quotes: Quote[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = quotes.length;

  useEffect(() => {
    if (paused || count < 2 || prefersReducedMotion()) return;
    const t = setInterval(() => setI((v) => (v + 1) % count), 6500);
    return () => clearInterval(t);
  }, [paused, count]);

  const go = (delta: number) => setI((v) => (v + delta + count) % count);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative min-h-[280px] sm:min-h-[240px]">
        {quotes.map((q, idx) => (
          <figure
            key={q.n}
            aria-hidden={idx !== i}
            className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(.23,1,.32,1)] ${
              idx === i
                ? "translate-y-0 opacity-100 blur-0"
                : "pointer-events-none translate-y-4 opacity-0 blur-[6px]"
            }`}
          >
            <blockquote className="font-display text-[clamp(1.35rem,3.2vw,2.1rem)] leading-[1.3] font-medium tracking-[-0.015em] text-paper balance">
              “{q.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-coral" aria-hidden />
              <span className="font-display text-[12px] font-semibold tracking-[0.2em] text-coral uppercase">
                {q.who}
              </span>
              <span className="font-display text-[11px] tracking-[0.16em] text-paper/55 uppercase">
                Google review
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="flex gap-2" role="tablist" aria-label="Reviews">
          {quotes.map((q, idx) => (
            <button
              key={q.n}
              role="tab"
              aria-selected={idx === i}
              aria-label={`Review ${idx + 1} of ${count}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(.23,1,.32,1)] ${
                idx === i ? "w-10 bg-coral" : "w-4 bg-paper/30 hover:bg-paper/60"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          {[
            [-1, "Previous review"],
            [1, "Next review"],
          ].map(([d, label]) => (
            <button
              key={label as string}
              aria-label={label as string}
              onClick={() => go(d as number)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-all duration-300 hover:border-coral hover:bg-coral hover:text-deep"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d={(d as number) < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
