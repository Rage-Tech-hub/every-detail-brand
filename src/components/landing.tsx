"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  BeforeAfter,
  Btn,
  Carousel,
  Counter,
  EMAIL,
  Eyebrow,
  LOGO,
  Marquee,
  Nav,
  PHONE,
  Reveal,
  ScrollProgress,
  StickyBar,
  TEL,
  Unknown,
  V,
  track,
  useInView,
} from "./ui";

/* Verified business data — sources listed at /brief */
const HOURS = [
  { day: "Mon–Fri", time: "2:00 PM – 8:30 PM" },
  { day: "Saturday", time: "9:00 AM – 8:00 PM" },
  { day: "Sunday", time: "9:00 AM – 3:30 PM" },
];

const AREA = [
  "Decatur",
  "Brookhaven",
  "Avondale Estates",
  "Chamblee",
  "North Buckhead",
  "North Druid Hills",
  "Sandy Springs",
  "Dunwoody",
  "Briarcliff",
  "Atlanta",
];

/* ------------------------------------------------------------------ */
function useParallax(strength = 0.16) {
  const ref = useRef<HTMLImageElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let frame = 0;
    const tick = () => {
      const y = window.scrollY;
      el.style.transform = `translate3d(0, ${y * strength}px, 0) scale(${
        1 + Math.min(y, 600) * 0.00012
      })`;
      frame = 0;
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [strength]);
  return ref;
}

function Section({
  id,
  children,
  className = "",
  tone = "paper",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "paper" | "paper2" | "deep";
}) {
  const ref = useInView<HTMLElement>(0.06);
  const bg =
    tone === "paper2"
      ? "bg-paper2"
      : tone === "deep"
        ? "bg-deep text-paper"
        : "bg-paper";
  return (
    <section
      id={id}
      ref={ref}
      className={`relative ${bg} ${className}`}
    >
      {children}
    </section>
  );
}

const shell = "mx-auto w-full max-w-[1440px] px-5 sm:px-8";

/* ================================================================== */
function Hero() {
  const parallax = useParallax(0.14);
  const heroRef = useInView<HTMLDivElement>(0.05);

  return (
    <div
      id="top"
      ref={heroRef}
      className="relative overflow-hidden pt-[68px] pb-16 sm:pb-24"
    >
      {/* ambient */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 h-[560px] w-[560px] rounded-full bg-coral/20 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-red/10 blur-[120px]"
      />

      <div className={`${shell} relative`}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Mobile car detailing · Decatur &amp; Atlanta</Eyebrow>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[clamp(2.75rem,7.4vw,5.5rem)] leading-[0.94] font-bold tracking-[-0.035em] text-ink balance">
                Your car,
                <br />
                back to its best
                <span className="text-red">.</span>
                <br />
                <span className="text-redtext">Without leaving home.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-[540px] text-[17px] leading-[1.65] text-muted sm:text-[19px]">
                We bring the water, the power and the price to your driveway.
                Text the year, make and model — you get your exact number back{" "}
                <span className="font-semibold text-ink">
                  before anything is booked
                </span>
                .
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Btn
                  href="#quote"
                  onClick={() =>
                    track("cta_click", { location: "hero", cta: "get_price" })
                  }
                >
                  Get my exact price
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Btn>
                <Btn
                  href={TEL}
                  variant="ghost"
                  onClick={() => track("call_click", { location: "hero" })}
                  className="!tracking-[0.06em]"
                >
                  Call {PHONE}
                </Btn>
              </div>
            </Reveal>

            {/* trust row */}
            <Reveal delay={300}>
              <div className="mt-11 flex flex-wrap items-center gap-x-9 gap-y-5 border-t border-line pt-7">
                <div>
                  <p className="numeral text-[44px] leading-[0.85] text-red">
                    <Counter to={5} decimals={1} /> ★
                  </p>
                  <p className="mt-1.5 font-display text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
                    <Counter to={170} suffix="+" /> Google reviews
                    <V where="everydetail.co" title="https://www.everydetail.co/" />
                  </p>
                </div>
                <div className="h-11 w-px bg-line" aria-hidden />
                <div className="space-y-1.5">
                  <p className="font-display text-[11px] font-semibold tracking-[0.14em] text-ink uppercase">
                    Best of Decaturish 2025 &amp; 2026
                    <V where="everydetail.co" title="https://www.everydetail.co/" />
                  </p>
                  <p className="font-display text-[11px] font-semibold tracking-[0.14em] text-ink uppercase">
                    Trusted by Emory University &amp; Cliff Valley School
                    <V where="everydetail.co" title="https://www.everydetail.co/" />
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* media */}
          <div className="lg:col-span-6">
            <Reveal variant="blur" delay={140}>
              <div className="relative">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-deep shadow-[0_40px_80px_-40px_rgba(20,18,16,.6)] sm:aspect-[4/3] lg:aspect-[4/5]">
                  <img
                    ref={parallax}
                    src="/images/hero.jpg"
                    alt="Water beading on a freshly detailed car panel in a Decatur driveway"
                    width={1536}
                    height={1024}
                    fetchPriority="high"
                    className="absolute inset-0 h-[118%] w-full object-cover object-center will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/75 via-deep/10 to-transparent" />
                </div>

                {/* floating price card */}
                <div
                  className="absolute -bottom-6 left-4 w-[220px] rounded-[6px] border border-line bg-paper p-4 shadow-[0_24px_50px_-24px_rgba(20,18,16,.5)] sm:left-6"
                  style={{ animation: "drift 6s ease-in-out infinite" }}
                >
                  <p className="font-display text-[9px] font-semibold tracking-[0.2em] text-muted uppercase">
                    Price before booking
                  </p>
                  <p className="numeral mt-1 text-[34px] leading-none text-red">
                    No deposit
                  </p>
                  <div className="mt-3 h-px bg-line" />
                  <p className="mt-2.5 text-[13px] leading-snug text-muted">
                    Send the car. Get the number. Then decide.
                  </p>
                </div>

                {/* logo badge */}
                <img
                  src={LOGO}
                  alt="Every Detail ATL"
                  width={120}
                  height={120}
                  className="absolute -top-5 -right-3 h-24 w-24 object-contain drop-shadow-[0_10px_24px_rgba(20,18,16,.35)] sm:h-28 sm:w-28"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
const PAINS = [
  {
    n: "01",
    title: "They never showed up",
    quote:
      "“They didn’t show up at the scheduled window of time. Very disappointing.”",
    src: "yelp.com/brands/a-e-mobile-detailing",
    url: "https://www.yelp.com/brands/a-e-mobile-detailing",
    fix: "You get a real time window and a heads-up before we arrive. Reviewers of this business say the team “arrived right on time” and “went out of their way to accommodate my schedule.”",
    fixSrc: "everydetail.co",
    fixUrl: "https://www.everydetail.co/",
  },
  {
    n: "02",
    title: "The price moved",
    quote:
      "“The detailer never made it clear exactly what services were included before starting the job.”",
    src: "reddit.com/r/AutoDetailing",
    url: "https://www.reddit.com/r/AutoDetailing/comments/1rvsvil/",
    fix: "Tell us the year, make and model first. The price for your car arrives before the slot is held — no add-ons invented at your curb.",
    fixSrc: "everydetail.co",
    fixUrl: "https://www.everydetail.co/",
  },
  {
    n: "03",
    title: "The job got rushed",
    quote: "“He admitted he was just trying to get it done because he was cold.”",
    src: "reddit.com/r/AutoDetailing",
    url: "https://www.reddit.com/r/AutoDetailing/comments/1rvsvil/",
    fix: "One car per booking, worked by a trained student-run crew. Reviewers say the team stays late to finish the job right.",
    fixSrc: "topdetailers.com",
    fixUrl: "https://topdetailers.com/georgia/atlanta/",
  },
];

function Friction() {
  return (
    <Section id="friction" tone="paper2" className="py-20 sm:py-28">
      <div className={shell}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>The problem</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink balance">
                Detailing reviews keep saying the same three things.
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-[1.7] text-muted">
                None of them are about the shine. They are about the
                experience — and every one of them is fixable before you ever
                hand over a key.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {PAINS.map((p, i) => (
                <Reveal key={p.n} delay={i * 90}>
                  <article className="group flex h-full flex-col rounded-[6px] border border-line bg-paper p-6 transition-all duration-500 ease-[cubic-bezier(.23,1,.32,1)] hover:-translate-y-1.5 hover:border-red/40 hover:shadow-[0_28px_60px_-30px_rgba(20,18,16,.45)]">
                    <span className="numeral text-[40px] leading-none text-coral transition-colors duration-300 group-hover:text-red">
                      {p.n}
                    </span>
                    <h3 className="mt-3 font-display text-[19px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                      {p.title}
                    </h3>
                    <blockquote className="mt-4 border-l-2 border-red/40 pl-3.5 text-[14px] leading-[1.6] text-muted italic">
                      {p.quote}
                    </blockquote>
                    <p className="mt-2.5 font-display text-[9px] tracking-[0.08em] text-redtext uppercase">
                      {p.src}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="mb-2.5 h-px w-full bg-line" />
                      <p className="font-display text-[10px] font-semibold tracking-[0.18em] text-ink uppercase">
                        What we do instead
                      </p>
                      <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
                        {p.fix}
                        <V where={p.fixSrc} title={p.fixUrl} />
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ================================================================== */
const LINES = [
  {
    ref: "M-01",
    name: "Maintenance Detail",
    desc: "Wash, interior vacuum and wipe-down, windows and wheels. It keeps a clean car clean.",
    price: "Priced for your vehicle",
    verified: true,
    feat: true,
  },
  {
    ref: "P-02",
    name: "Premium Detail",
    desc: "Full interior deep clean, spray sealant paint protection, plus seats, mats, dash, console, doors and cupholders.",
    price: "Priced for your vehicle",
    verified: true,
    feat: true,
  },
  {
    ref: "F-03",
    name: "Factory Reset",
    desc: "The heavy interior reset for a car that has been let go.",
    price: "Priced for your vehicle",
    verified: false,
    feat: false,
  },
  {
    ref: "C-04",
    name: "Paint Correction & Ceramic",
    desc: "Correction and protection for paint that deserves more than a wash.",
    price: "From $395",
    verified: true,
    feat: true,
  },
  {
    ref: "D-05",
    name: "Detail+ Membership",
    desc: "Keep the car on a regular cycle so it never gets that bad again.",
    price: "Priced for your vehicle",
    verified: false,
    feat: false,
  },
];

function Services() {
  return (
    <Section id="services" className="py-20 sm:py-28">
      <div className={shell}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>The menu</Eyebrow>
              <h2 className="mt-5 max-w-xl font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink balance">
                One car. Five ways back.
              </h2>
            </div>
            <p className="max-w-sm text-[16px] leading-[1.7] text-muted">
              Every job happens in your driveway. Send the vehicle and the
              number comes back.
              <span className="mt-3 block">
                Only one price is published by this business today:{" "}
                <span className="font-semibold text-ink">from $395</span> for
                correction and ceramic.
                <V
                  where="everydetail.co"
                  title="https://www.everydetail.co/our-services"
                />
              </span>
            </p>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-ink/80">
          {LINES.map((l, i) => (
            <Reveal key={l.ref} delay={i * 60}>
              <div className="group grid grid-cols-1 items-baseline gap-2 border-b border-line py-6 transition-colors duration-300 hover:bg-paper2/70 md:grid-cols-[5rem_1fr_auto] md:gap-6">
                <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-red uppercase">
                  {l.ref}
                </span>

                <div>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <h3
                      className={`font-display text-[clamp(1.15rem,2.4vw,1.6rem)] leading-tight font-semibold tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(.23,1,.32,1)] group-hover:translate-x-1.5 ${
                        l.feat ? "text-ink" : "text-ink/85"
                      }`}
                    >
                      {l.name}
                    </h3>
                    {l.feat ? (
                      <span className="rounded-full bg-coral/20 px-2.5 py-0.5 font-display text-[9px] font-semibold tracking-[0.16em] text-redtext uppercase">
                        Most booked
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 max-w-2xl text-[15px] leading-[1.6] text-muted">
                    {l.desc}
                    {l.verified ? null : (
                      <>
                        {" "}
                        <Unknown what="description pending owner" />
                      </>
                    )}
                  </p>
                </div>

                <div className="md:text-right">
                  <p
                    className={`numeral text-[26px] leading-none ${
                      l.verified ? "text-red" : "text-ink/70"
                    }`}
                  >
                    {l.price}
                  </p>
                  {l.verified ? (
                    <p className="mt-1.5 font-display text-[9px] tracking-[0.08em] text-redtext uppercase">
                      <V
                        where="everydetail.co"
                        title="https://www.everydetail.co/our-services"
                      />
                    </p>
                  ) : (
                    <p className="mt-1.5">
                      <Unknown what="price pending owner" />
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Btn
              href="#quote"
              onClick={() =>
                track("cta_click", { location: "services", cta: "get_price" })
              }
            >
              Price my car
            </Btn>
            <Btn
              href={TEL}
              variant="ghost"
              onClick={() => track("call_click", { location: "services" })}
            >
              Call {PHONE}
            </Btn>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ================================================================== */
const STATS = [
  { to: 5, dec: 1, suffix: "", label: "Average rating", sub: "Google reviews" },
  { to: 170, dec: 0, suffix: "+", label: "Five-star reviews", sub: "As published" },
  { to: 10, dec: 0, suffix: "", label: "Neighborhoods", sub: "Served weekly" },
  { to: 100, dec: 0, suffix: "%", label: "Electric rigs", sub: "Own water + power" },
];

function Results() {
  return (
    <Section id="results" tone="paper2" className="py-20 sm:py-28">
      <div className={shell}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>The result</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink balance">
                Same car. Same driveway. Two hours later.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-muted">
                Pollen film, brake dust, road grime and a haze on the glass —
                gone, without you leaving the house.
              </p>
              <div className="mt-7 rounded-[6px] border border-line bg-paper p-5">
                <p className="font-display text-[10px] font-semibold tracking-[0.2em] text-redtext uppercase">
                  Image note
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                  Illustrative before/after pair, not a documented customer
                  vehicle.
                  <Unknown what="real job photos pending owner" />
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal variant="blur">
              <BeforeAfter
                before="/images/before.jpg"
                after="/images/after.jpg"
                beforeAlt="Neglected car covered in pollen and road grime before detailing"
                afterAlt="Same car detailed to a deep gloss finish after detailing"
              />
            </Reveal>
          </div>
        </div>

        {/* counters */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-line bg-line lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="h-full bg-paper p-6 text-center transition-colors duration-500 hover:bg-paper2 sm:p-8">
                <p className="numeral text-[clamp(3rem,7vw,4.5rem)] leading-[0.82] text-red">
                  <Counter to={s.to} decimals={s.dec} suffix={s.suffix} />
                </p>
                <p className="mt-3 font-display text-[11px] font-semibold tracking-[0.18em] text-ink uppercase">
                  {s.label}
                </p>
                <p className="mt-1 font-display text-[10px] tracking-[0.14em] text-muted uppercase">
                  {s.sub}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 font-display text-[10px] tracking-[0.1em] text-muted uppercase">
          Rating and review count as stated by the business
          <V where="everydetail.co" title="https://www.everydetail.co/" />
          — third-party directories show different totals.
        </p>
      </div>
    </Section>
  );
}

/* ================================================================== */
const QUOTES = [
  {
    n: "01",
    quote:
      "They went out of their way to accommodate my schedule, and my car was pristine when they finished.",
    who: "Mazie G.",
  },
  {
    n: "02",
    quote: "He and his team arrived right on time and were very professional.",
    who: "Allison R.",
  },
  { n: "03", quote: "My 11 year-old car looks brand new.", who: "Rutledge H." },
  {
    n: "04",
    quote:
      "The price was reasonable, and both cars have never looked better since they were new.",
    who: "Steve W.",
  },
];

function Proof() {
  return (
    <Section id="proof" tone="deep" className="overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-red/25 blur-[140px]"
      />
      <div className={`${shell} relative`}>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow tone="paper">The proof</Eyebrow>
              <p className="mt-6 font-display text-[clamp(4.5rem,15vw,9rem)] leading-[0.8] font-bold tracking-[-0.05em] text-coral">
                <Counter to={170} suffix="+" />
              </p>
              <p className="mt-4 font-display text-[12px] font-semibold tracking-[0.2em] text-paper uppercase">
                Five-star Google reviews
              </p>
              <div className="mt-6 h-px w-full bg-paper/20" />
              <p className="mt-5 text-[15px] leading-[1.7] text-paper/70">
                Quoted exactly as this business publishes them, with the first
                name it shows. No rewritten reviews.
              </p>
              <p className="mt-3">
                <Unknown what="full review links pending owner" />
              </p>
              <div className="mt-8 flex gap-1.5" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <svg
                    key={s}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="#d56865"
                    aria-hidden
                  >
                    <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
                  </svg>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <Carousel quotes={QUOTES} />
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ================================================================== */
const WHY = [
  [
    "Student-run, run like a company",
    "Built by students, trained and supervised on the job — then held to a company standard.",
  ],
  [
    "100% electric rigs",
    "Own water and battery power. No generator, no outlet, no hose from your neighbor.",
  ],
  [
    "We come to the car",
    "No shop to drive to, no ride to arrange, no waiting room. It happens in your driveway.",
  ],
  [
    "Two of Atlanta's institutions trust us",
    "Emory University and Cliff Valley School book this crew.",
  ],
];

function WhyUs() {
  return (
    <Section id="whyus" className="py-20 sm:py-28">
      <div className={shell}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Why this crew</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink balance">
                The shop comes to the car.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-muted">
                Everything arrives on board — water, power, pads, towels — and
                leaves with the mess.
              </p>
              <div className="mt-8 overflow-hidden rounded-[6px] border border-line">
                <img
                  src="/images/rig.jpg"
                  alt="Mobile detailing setup parked at a residential curb"
                  loading="lazy"
                  width={1536}
                  height={1024}
                  className="h-64 w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.23,1,.32,1)] hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-ink/80">
              {WHY.map(([title, body], i) => (
                <Reveal key={title} delay={i * 70}>
                  <div className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-8">
                    <span className="numeral text-[34px] leading-none text-coral transition-all duration-500 group-hover:translate-x-1 group-hover:text-red">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(1.05rem,2.2vw,1.4rem)] leading-tight font-semibold tracking-[-0.02em] text-ink">
                        {title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[15.5px] leading-[1.65] text-muted">
                        {body}
                        <V where="everydetail.co" title="https://www.everydetail.co/" />
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ================================================================== */
const STEPS = [
  {
    n: "01",
    t: "Send the car",
    d: "Call or text the year, make and model plus your street. That is everything we need to start.",
  },
  {
    n: "02",
    t: "Get your price",
    d: "We send the price for your vehicle and a time window. Nothing is booked until you say yes.",
  },
  {
    n: "03",
    t: "We come to you",
    d: "The crew arrives with water and power, works in your driveway, and walks the car with you at the end.",
  },
];

function Process() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLDivElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <Section id="process" tone="paper2" className="py-20 sm:py-28">
      <div className={shell}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow>How it works</Eyebrow>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink balance">
                  Three steps.
                  <br />
                  About two minutes.
                </h2>

                <ol className="mt-9 space-y-3" aria-hidden>
                  {STEPS.map((s, i) => (
                    <li key={s.n} className="flex items-center gap-4">
                      <span
                        className={`numeral flex h-11 w-11 items-center justify-center rounded-full border text-[19px] transition-all duration-500 ease-[cubic-bezier(.23,1,.32,1)] ${
                          active === i
                            ? "border-red bg-red text-white"
                            : "border-line bg-paper text-muted"
                        }`}
                      >
                        {s.n}
                      </span>
                      <span
                        className={`font-display text-[15px] font-medium tracking-[-0.01em] transition-colors duration-500 ${
                          active === i ? "text-ink" : "text-muted"
                        }`}
                      >
                        {s.t}
                      </span>
                      <span
                        className={`h-px flex-1 origin-left transition-transform duration-700 ease-[cubic-bezier(.23,1,.32,1)] ${
                          active === i
                            ? "scale-x-100 bg-red"
                            : "scale-x-50 bg-line"
                        }`}
                      />
                    </li>
                  ))}
                </ol>

                <div className="mt-9 overflow-hidden rounded-[6px] border border-line">
                  <img
                    src="/images/foam.jpg"
                    alt="Foam and wash mitt on a car door during a mobile detail"
                    loading="lazy"
                    width={1536}
                    height={1024}
                    className="h-56 w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                data-idx={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="flex min-h-[46vh] flex-col justify-center border-b border-line py-10 last:border-b-0 lg:min-h-[52vh]"
              >
                <Reveal>
                  <p className="numeral text-[clamp(4rem,11vw,7rem)] leading-[0.8] text-coral">
                    {s.n}
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(1.5rem,3.4vw,2.3rem)] leading-tight font-semibold tracking-[-0.03em] text-ink">
                    {s.t}
                  </h3>
                  <p className="mt-4 max-w-lg text-[17px] leading-[1.65] text-muted">
                    {s.d}
                  </p>
                  <div className="mt-6 h-px w-24 bg-red" />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ================================================================== */
function Promise() {
  return (
    <Section id="promise" className="py-20 sm:py-28">
      <div className={shell}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Risk reversal</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink balance">
                No promise is printed here yet.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-muted">
                This business does not publish a workmanship guarantee or a
                re-do policy on its website or listings. Rather than invent
                one, the space is held for the owner&apos;s real words.
                <V
                  where="everydetail.co"
                  title="https://www.everydetail.co/ — no guarantee text found"
                />
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="relative rounded-[6px] border-2 border-dashed border-red/60 bg-red/5 p-7 sm:p-9">
                <span className="absolute -top-3.5 left-7 bg-paper px-3 font-display text-[10px] font-semibold tracking-[0.2em] text-red uppercase">
                  Owner sign-off required before launch
                </span>
                <p className="font-display text-[clamp(1.4rem,3.6vw,2.3rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-ink balance">
                  “If we are late past your window, your next detail is $25
                  off.”
                </p>
                <p className="mt-5 text-[15px] leading-[1.7] text-muted">
                  Suggested wording, written to answer the number-one complaint
                  in this category: no-shows. Not a current offer.{" "}
                  <Unknown what="guarantee awaiting approval" />
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <span className="rotate-[-3deg] rounded-[3px] border-2 border-red px-3.5 py-1.5 font-display text-[11px] font-bold tracking-[0.18em] text-red uppercase opacity-90">
                    Not approved
                  </span>
                  <span className="font-display text-[11px] tracking-[0.16em] text-muted uppercase">
                    Sign: ______________
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ================================================================== */
const FAQ = [
  {
    q: "Do you need my hose or an outlet?",
    a: "No. The rigs carry their own water and battery power, so there is no generator and no outlet needed. All we need is room to work around the car.",
    v: "everydetail.co/our-services",
    url: "https://www.everydetail.co/our-services",
  },
  { q: "How long does a detail take?", unknown: "timing pending owner" },
  {
    q: "What if the price is different when you get here?",
    a: "The price for your vehicle is sent before the booking is confirmed. If anything changes the number, we call you first.",
    v: "everydetail.co",
    url: "https://www.everydetail.co/",
  },
  { q: "What happens if it rains?", unknown: "weather policy pending owner" },
  { q: "Do I have to be there the whole time?", unknown: "answer pending owner" },
  {
    q: "How do I pay?",
    a: "The Google listing for this business says it accepts Zelle, and takes online appointments.",
    v: "yelp.com/biz/every-detail-decatur",
    url: "https://www.yelp.com/biz/every-detail-decatur",
  },
  {
    q: "Where do you work?",
    a: "Decatur, Brookhaven, Avondale Estates, Chamblee, North Buckhead, North Druid Hills, Sandy Springs, Dunwoody, Briarcliff and Atlanta.",
    v: "everydetail.co",
    url: "https://www.everydetail.co/",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" tone="paper2" className="py-20 sm:py-28">
      <div className={shell}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Straight answers</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink balance">
                No marketing. Just the answer.
              </h2>
              <div className="mt-8 overflow-hidden rounded-[6px] border border-line">
                <img
                  src="/images/interior.jpg"
                  alt="Clean car interior with vacuum lines in the carpet"
                  loading="lazy"
                  width={1536}
                  height={1024}
                  className="h-60 w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-ink/80">
              {FAQ.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q} className="border-b border-line">
                    <h3>
                      <button
                        onClick={() => {
                          setOpen(isOpen ? null : i);
                          track("faq_open", { index: String(i) });
                        }}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left"
                      >
                        <span
                          className={`font-display text-[clamp(1rem,2vw,1.25rem)] leading-snug font-medium tracking-[-0.02em] transition-colors duration-300 ${
                            isOpen ? "text-red" : "text-ink"
                          }`}
                        >
                          {f.q}
                        </span>
                        <span
                          className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(.23,1,.32,1)] ${
                            isOpen
                              ? "rotate-45 border-red bg-red text-white"
                              : "border-line text-ink"
                          }`}
                          aria-hidden
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M12 5v14M5 12h14"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <div className={`acc-panel ${isOpen ? "open" : ""}`}>
                      <div className="acc-inner">
                        <div className="pb-6 pr-10 text-[16px] leading-[1.7] text-muted">
                          {f.a ? (
                            <>
                              {f.a}
                              <V where={f.v ?? "everydetail.co"} title={f.url} />
                            </>
                          ) : (
                            <Unknown what={f.unknown ?? "pending owner"} />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ================================================================== */
function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      contact: String(data.get("contact") ?? ""),
      vehicle: String(data.get("vehicle") ?? ""),
      service: String(data.get("service") ?? ""),
      source: "landing-page",
    };
    setStatus("sending");
    track("form_submit", { service: payload.service });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong.");
        track("form_error", { step: "submit" });
        return;
      }
      setStatus("sent");
      setMessage("Got it. We will text your price back during posted hours.");
      track("lead_created", { service: payload.service });
      form.reset();
    } catch {
      setStatus("error");
      setMessage("We could not send that. Call (404) 855-0672 instead.");
      track("form_error", { step: "network" });
    }
  }

  const input =
    "w-full rounded-[4px] border border-line bg-field px-4 py-3.5 text-[16px] text-ink transition-all duration-300 placeholder:text-muted/70 focus:border-red focus:bg-paper focus:outline-none";
  const lbl = "font-display text-[10px] font-semibold tracking-[0.18em] text-muted uppercase";

  return (
    <Section id="quote" className="py-20 sm:py-28">
      <div className={shell}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Get started</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2.1rem,5vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.035em] text-ink">
                Send the car.
                <br />
                <span className="text-red">Get the price.</span>
              </h2>
              <p className="mt-5 max-w-md text-[17px] leading-[1.7] text-muted">
                Four fields. You get the price for your vehicle and a time
                window back — no deposit, no obligation.
              </p>

              <div className="mt-9 rounded-[6px] border border-line bg-paper2 p-6">
                <p className="font-display text-[10px] font-semibold tracking-[0.2em] text-muted uppercase">
                  Faster
                </p>
                <a
                  href={TEL}
                  onClick={() => track("call_click", { location: "quote_block" })}
                  className="numeral tabular mt-1.5 block text-[clamp(2.2rem,6vw,3.2rem)] leading-none text-ink transition-colors duration-300 hover:text-red"
                >
                  {PHONE}
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  onClick={() => track("email_click", { location: "quote_block" })}
                  className="mt-4 block font-display text-[13px] break-all text-redtext underline decoration-red/40 underline-offset-4 transition-colors hover:text-red"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="mt-8">
                <p className={lbl}>
                  Posted hours
                  <V
                    where="yelp + mapquest"
                    title="https://www.yelp.com/biz/every-detail-decatur"
                  />
                </p>
                <dl className="mt-3 border-t border-line">
                  {HOURS.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-center justify-between border-b border-line py-2.5"
                    >
                      <dt className="font-display text-[13px] tracking-[0.06em] text-muted">
                        {h.day}
                      </dt>
                      <dd className="tabular font-display text-[14px] font-medium text-ink">
                        {h.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <form
                onSubmit={onSubmit}
                noValidate
                className="rounded-[6px] border border-line bg-paper2 p-6 shadow-[0_30px_70px_-45px_rgba(20,18,16,.6)] sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-display text-[10px] font-semibold tracking-[0.2em] text-red uppercase">
                    Quote request
                  </p>
                  <p className="font-display text-[10px] tracking-[0.16em] text-muted uppercase">
                    4 fields · 30 seconds
                  </p>
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={lbl}>1 · Name</span>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Jordan"
                      className={`mt-2 ${input}`}
                    />
                  </label>
                  <label className="block">
                    <span className={lbl}>2 · Phone or email</span>
                    <input
                      name="contact"
                      type="text"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      placeholder="404-555-0123"
                      className={`mt-2 ${input}`}
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className={lbl}>3 · Year, make and model</span>
                    <input
                      name="vehicle"
                      type="text"
                      required
                      placeholder="2019 Honda Pilot"
                      className={`mt-2 ${input}`}
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className={lbl}>4 · What does it need?</span>
                    <select
                      name="service"
                      required
                      defaultValue="Not sure yet"
                      className={`mt-2 ${input} appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                      }}
                    >
                      <option>Maintenance Detail</option>
                      <option>Premium Detail</option>
                      <option>Factory Reset</option>
                      <option>Paint Correction</option>
                      <option>Ceramic Coating</option>
                      <option>Detail+ Membership</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                </div>

                <Btn
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={() =>
                    track("cta_click", { location: "form", cta: "submit" })
                  }
                >
                  {status === "sending" ? "Sending…" : "Text me my price"}
                </Btn>

                <div aria-live="polite" className="mt-5 min-h-[2.75rem]">
                  {status === "sent" ? (
                    <p className="rounded-[4px] border-l-2 border-red bg-coral/15 px-4 py-3 text-[15px] text-ink">
                      {message}
                    </p>
                  ) : null}
                  {status === "error" ? (
                    <p className="rounded-[4px] border-l-2 border-ink bg-paper px-4 py-3 text-[15px] text-ink">
                      {message}
                    </p>
                  ) : null}
                  {status === "idle" ? (
                    <p className="font-display text-[10px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                      No deposit taken on this page · we confirm the price first
                    </p>
                  ) : null}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ================================================================== */
function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-40 h-[520px] w-[520px] rounded-full bg-red/25 blur-[150px]"
      />
      <div className={`${shell} relative py-16 sm:py-20`}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={LOGO}
              alt="Every Detail ATL"
              width={88}
              height={88}
              className="h-20 w-20 object-contain"
            />
            <p className="mt-6 font-display text-[clamp(2rem,5.4vw,3.4rem)] leading-[0.98] font-bold tracking-[-0.04em] text-paper">
              Your car, back to its best
              <span className="text-coral">.</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Btn href={TEL} onClick={() => track("call_click", { location: "footer" })}>
                Call {PHONE}
              </Btn>
              <Btn
                href="#quote"
                variant="light"
                onClick={() =>
                  track("cta_click", { location: "footer", cta: "get_price" })
                }
              >
                Get my price
              </Btn>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-display text-[10px] font-semibold tracking-[0.2em] text-coral uppercase">
              Name · Address · Phone
            </p>
            <address className="mt-4 space-y-1 text-[15.5px] leading-[1.7] not-italic text-paper/85">
              <p className="font-display text-[17px] font-semibold text-paper">
                Every Detail
              </p>
              <p>223 Coventry Rd</p>
              <p>Decatur, GA 30030</p>
              <p>
                <a
                  href={TEL}
                  onClick={() => track("call_click", { location: "footer_address" })}
                  className="tabular underline decoration-coral/60 underline-offset-4 transition-colors hover:text-coral"
                >
                  {PHONE}
                </a>
              </p>
              <p className="pt-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-[14px] break-all underline decoration-coral/60 underline-offset-4 transition-colors hover:text-coral"
                >
                  {EMAIL}
                </a>
              </p>
            </address>
            <p className="mt-4 font-display text-[9px] tracking-[0.1em] text-paper/50 uppercase">
              Listing name and address match the public profiles
              <span
                title="https://www.yelp.com/biz/every-detail-decatur"
                className="ml-1.5 text-coral"
              >
                ▣ yelp · mapquest
              </span>
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-display text-[10px] font-semibold tracking-[0.2em] text-coral uppercase">
              Hours
            </p>
            <dl className="mt-4 border-t border-paper/15">
              {HOURS.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between border-b border-paper/10 py-2.5"
                >
                  <dt className="font-display text-[13px] text-paper/65">{h.day}</dt>
                  <dd className="tabular font-display text-[13.5px] text-paper">
                    {h.time}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-7 font-display text-[10px] font-semibold tracking-[0.2em] text-coral uppercase">
              Service area
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[14px] text-paper/80">
              {AREA.map((a) => (
                <li key={a} className="after:ml-3 after:text-coral after:content-['·'] last:after:content-['']">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-6 font-display text-[10px] tracking-[0.14em] text-paper/50 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© Every Detail Mobile Detailing LLC · Decatur, Georgia</p>
          <p>
            Brand colors and logo from everydetail.co
            <span className="ml-1.5 text-coral">▣ verified</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ================================================================== */
export default function Landing() {
  useEffect(() => {
    track("page_view", { page: "landing-v2" });
  }, []);

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <Nav />

      <main className="pb-[76px] lg:pb-0">
        <Hero />

        <Marquee
          items={[
            "We bring our own water",
            "100% electric rigs",
            "No shop. No drop-off.",
            "Best of Decaturish 2025 & 2026",
            "Trusted by Emory University",
            "Price before you book",
            "Student-run crew",
          ]}
          duration={44}
        />

        <Friction />
        <Results />
        <Services />
        <Proof />
        <WhyUs />
        <Process />
        <Promise />
        <Faq />
        <QuoteForm />
        <Footer />
      </main>

      <StickyBar />
    </div>
  );
}
