import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Strategy Brief, Checklist & A/B Plan",
  description:
    "Stages 1–5 for the Every Detail landing page: business audit, competitor analysis, positioning, pre-launch placeholder checklist, A/B tests and tracking plan.",
  robots: { index: false, follow: false },
};

type Row = { k: string; v: ReactNode };

function Field({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <section className="border-t border-ink pt-5">
      <h2 className="font-mono text-[11px] tracking-[0.24em] text-stamp uppercase">
        {label}
      </h2>
      <dl className="mt-3">
        {rows.map((r) => (
          <div
            key={r.k}
            className="grid gap-1 border-b border-rule py-3 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6"
          >
            <dt className="font-mono text-[11px] tracking-[0.1em] text-inkmid uppercase">
              {r.k}
            </dt>
            <dd className="text-[15px] leading-[1.6] text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Tag({ kind, children }: { kind: "v" | "i" | "u"; children: ReactNode }) {
  const map = {
    v: "bg-verify text-white",
    i: "bg-ink text-paper",
    u: "bg-paper2 text-verify border border-verify",
  } as const;
  return (
    <span
      className={`mr-2 mt-1 inline-block max-w-full px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] break-words uppercase ${map[kind]}`}
    >
      {children}
    </span>
  );
}

const VER = (src: string) => (
  <Tag kind="v">verified: {src}</Tag>
);
const INF = () => <Tag kind="i">inferred</Tag>;
const UNK = () => <Tag kind="u">unknown</Tag>;

export default function BriefPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pt-10 pb-24 sm:px-8">
      <header className="border-b-2 border-ink pb-6">
        <p className="font-mono text-[11px] tracking-[0.24em] text-stamp uppercase">
          Deliverable · Strategy brief
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,7vw,3.6rem)] leading-[0.95] uppercase">
          Every Detail
          <br />
          <span className="text-stamp">Conversion rebuild</span>
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-inkmid">
          Stages 1–5. Every fact carries a label:{" "}
          <Tag kind="v">verified: source url</Tag>
          <Tag kind="i">inferred</Tag>
          <Tag kind="u">unknown</Tag>
          Nothing was invented — no hex codes, logos, ratings, prices,
          licenses or guarantees.
        </p>
        <p className="mt-3">
          <a
            href="/"
            className="font-mono text-[12px] tracking-[0.14em] text-verify uppercase underline underline-offset-4"
          >
            ← Back to the landing page
          </a>
        </p>
      </header>

      <div className="mt-10 space-y-10">
        <Field
          label="Stage 1 · Business & brand audit"
          rows={[
            {
              k: "Sub-niche",
              v: (
                <>
                  Mobile car detailing — interior + exterior, paint correction
                  and ceramic coating, done at the customer&apos;s address by a
                  student-run crew on 100% electric rigs that carry their own
                  water and power. Not a fixed-site wash.
                  {VER("everydetail.co")}
                </>
              ),
            },
            {
              k: "What they sell",
              v: (
                <>
                  Maintenance Detail · Premium Detail · Factory Reset · Paint
                  Correction · Ceramic Coating · Detail+ Membership · gift
                  cards. {VER("everydetail.co + /our-services + /gift-cards")}
                </>
              ),
            },
            {
              k: "Price tier signal",
              v: (
                <>
                  Only one published number: <strong>From $395</strong> for
                  correction/protection {VER("everydetail.co/our-services")}.
                  Third-party directories describe the business as
                  &ldquo;pricing available by custom quote&rdquo;
                  {VER("cardetailersdirectory.com")}
                  . Competitor Mint Mobile Detail publishes $179.99 / $244.99 /
                  $429.99 {VER("getmintmobiledetail.com")}.{" "}
                  {INF()} Mid-to-upper tier on price, low on price visibility.
                </>
              ),
            },
            {
              k: "Service area",
              v: (
                <>
                  Decatur, Brookhaven, Avondale Estates, Chamblee, North
                  Buckhead, North Druid Hills, Sandy Springs, Dunwoody,
                  Briarcliff, Atlanta {VER("everydetail.co")}
                </>
              ),
            },
            {
              k: "Hours",
              v: (
                <>
                  Mon–Fri 2:00 PM–8:30 PM · Sat 9:00 AM–8:00 PM · Sun 9:00
                  AM–3:30 PM {VER("yelp.com/biz/every-detail-decatur")}{" "}
                  {VER("mapquest.com/us/georgia/every-detail-777856407")}{" "}
                  {INF()} A second snapshot reads &ldquo;9:00 AM – 8:00
                  PM&rdquo; — owner must confirm the current Google hours.
                </>
              ),
            },
            {
              k: "Contact",
              v: (
                <>
                  Phone (404) 855-0672 {VER("everydetail.co, Yelp, MapQuest")}.
                  Email conflict: the brief supplies{" "}
                  <strong>booking@cleanonscene.com</strong> while the site
                  footer shows <strong>hello@everydetail.co</strong>{" "}
                  {VER("everydetail.co")} {UNK()} — owner must confirm which
                  receives leads. Both are on the page until then.
                </>
              ),
            },
            {
              k: "Logo",
              v: (
                <>
                  <strong>Found and used — real asset, not a placeholder.</strong>{" "}
                  <code>/brand/every-detail-logo.png</code>, 1000×1000 RGBA
                  transparent PNG, coral circular badge reading
                  &ldquo;EVERY DETAIL · ATL&rdquo;{" "}
                  {VER("everydetail.co/brand/every-detail-logo.png")}. Copied to{" "}
                  <code>public/images/logo.png</code> and used in the nav, as
                  the hero badge, and in the footer.
                </>
              ),
            },
            {
              k: "Brand colors",
              v: (
                <>
                  <strong>Verified from the live stylesheet</strong> — read out
                  of the custom properties on the everydetail.co CSS chunks,
                  not sampled or guessed {VER(
                    "everydetail.co/_next/static/immutable/chunks/*.css",
                  )}
                  . Palette in use on the page:
                  <ul className="mt-2 grid gap-1 font-mono text-[13px] sm:grid-cols-2">
                    <li><code>--color-paper:#f3f1ec</code> — surface</li>
                    <li><code>--color-paper2:#ebe6dd</code> — alt sections</li>
                    <li><code>--color-ink:#111</code> — body text</li>
                    <li><code>--color-muted:#666</code> — secondary text</li>
                    <li><code>--color-red:#b8363d</code> — primary CTA</li>
                    <li><code>--color-logo-red:#d56865</code> — logo coral</li>
                    <li><code>--color-red-text:#8d3e3d</code> — small accents</li>
                    <li><code>--color-oxblood:#590d07</code> — CTA hover</li>
                    <li><code>--color-sand:#dbc7b3</code> — borders</li>
                    <li><code>--color-line:#11111124</code> — hairlines</li>
                  </ul>
                  <p className="mt-3">
                    <strong>WCAG AA check against their own palette:</strong>{" "}
                    white on <code>#b8363d</code> = <strong>5.78</strong> ✅ ·
                    white on <code>#590d07</code> = 14.14 ✅ · ink on paper =
                    16.73 ✅ · <code>#666</code> on paper = 5.09 ✅ ·{" "}
                    <code>#8d3e3d</code> on paper = 6.44 ✅.{" "}
                    <strong>Two failures found and worked around:</strong> coral{" "}
                    <code>#d56865</code> as text on paper ={" "}
                    <strong>3.10 ❌</strong> and white on coral ={" "}
                    <strong>3.50 ❌</strong>. Coral is therefore used only for
                    the logo, hairlines, large display numerals and glows
                    (graphic contrast 3.10 ≥ 3.0 ✅) — never for body text and
                    never as a button fill. <code>#b8363d</code> carries every
                    CTA. <strong>No shades were altered.</strong>
                  </p>
                </>
              ),
            },
            {
              k: "Fonts",
              v: (
                <>
                  <strong>Verified from the live stylesheet:</strong>{" "}
                  <code>--font-display: &quot;Space Grotesk&quot;</code>,{" "}
                  <code>--font-body: &quot;Barlow&quot;</code>,{" "}
                  <code>--font-numeral: &quot;Bebas Neue&quot;</code>{" "}
                  {VER("everydetail.co CSS custom properties")} — the same three
                  families now load on the new page. Also carried over:{" "}
                  <code>--radius-photo:3px</code>,{" "}
                  <code>--radius-panel:6px</code>,{" "}
                  <code>--ease-out:cubic-bezier(.23,1,.32,1)</code> and{" "}
                  <code>--bk-gutter:clamp(20px,3vw,38px)</code>.
                </>
              ),
            },
            {
              k: "Current headline",
              v: (
                <>
                  &ldquo;YOUR CAR. BACK TO ITS BEST.&rdquo; with subhead
                  &ldquo;Mobile car detailing in Decatur &amp; Atlanta&rdquo;
                  {VER("everydetail.co")}
                </>
              ),
            },
            {
              k: "Current positioning",
              v: (
                <>
                  Student-run, professionally detailed mobile detailing with
                  100% electric rigs that bring their own power and water
                  {VER("everydetail.co embedded JSON-LD")}
                </>
              ),
            },
            {
              k: "Proof assets",
              v: (
                <>
                  <p className="mb-2">
                    5.0 ★ · 170+ Google reviews as stated on their own site
                    {VER("everydetail.co")} — third-party snapshots differ:
                    56 {VER("cardetailfinder.com")}, 99{" "}
                    {VER("washindex.com (May 2026)")}, 135{" "}
                    {VER("topdetailers.com (Aug 2026)")}. {INF()} Use the
                    current Google count before launch.
                  </p>
                  <p className="mb-2">
                    Best of Decaturish 2025 &amp; 2026
                    {VER("everydetail.co")}. Trusted by Emory University &amp;
                    Cliff Valley School {VER("everydetail.co")}.
                  </p>
                  <p className="mb-2">
                    Instagram @everydetail.atl, 770 followers{" "}
                    {VER("instagram.com/everydetail.atl")}.
                  </p>
                  <p>
                    License number {UNK()} · years in business {UNK()} ·
                    insurance/bonding {UNK()} · awards besides Decaturish{" "}
                    {UNK()} · real photo files {UNK()} — the images on this page
                    are generated stand-ins, not their photography.
                  </p>
                </>
              ),
            },
            {
              k: "Current conversion audit",
              v: (
                <ol className="space-y-2">
                  <li>
                    <strong>1. Phone is not above the fold.</strong> The
                    extracted hero carries a review link and two badges but no
                    tel: link — on a phone that is the highest-intent action
                    {VER("everydetail.co hero markup")} {INF()} Revenue impact:
                    highest.
                  </li>
                  <li>
                    <strong>2. No price before commitment.</strong> The flow is
                    &ldquo;ONE CAR. THREE WAYS BACK. → Tap one to
                    continue&rdquo; before any number appears; only one package
                    price is published sitewide {VER("everydetail.co")}
                    {INF()} The category&apos;s most common complaint is a price
                    that changes later.
                  </li>
                  <li>
                    <strong>3. Multi-step before value.</strong> The vehicle
                    search box is the hero&apos;s only first action, so a
                    visitor who just wants a number or a human has to interact
                    first {VER("hero markup")} {INF()}
                  </li>
                  <li>
                    <strong>4. Proof is not linked or dated.</strong> Three
                    short first-name quotes, no review count source link, and
                    counts disagree across directories {INF()}
                  </li>
                  <li>
                    <strong>5. No risk reversal anywhere.</strong> No guarantee,
                    no re-do policy, no deposit/cancellation terms published
                    {INF()} — silence leaves the no-show fear unaddressed.
                  </li>
                </ol>
              ),
            },
          ]}
        />

        <Field
          label="Stage 2 · Competitor analysis"
          rows={[
            {
              k: "How chosen",
              v: (
                <>
                  Ranked local lists for &ldquo;car detailing Decatur GA&rdquo;
                  {VER("washindex.com/car-wash-types/detail/decatur-ga")}{" "}
                  {VER("cardetailfinder.com/georgia/decatur")}{" "}
                  {VER("topdetailers.com/georgia/atlanta/")} — same service,
                  same city, mobile or fixed. 66 detailing/tinting listings in
                  Decatur, market average 4.758★ {VER("cardetailfinder.com")}.
                </>
              ),
            },
            {
              k: "1 · Mint Mobile Detail",
              v: (
                <>
                  2852 E College Ave, Decatur 30030 · 5.0★ / 1,890 Google
                  reviews {VER("washindex.com")} (topdetailers.com shows
                  4.9★ / 2,000 {VER("topdetailers.com")}).{" "}
                  <strong>Offer:</strong> Essentials $179.99, Deluxe $244.99,
                  Superior $429.99, published by vehicle size{" "}
                  {VER("getmintmobiledetail.com/car-detailing-prices")}.{" "}
                  <strong>CTA:</strong> Book online / add to quote.{" "}
                  <strong>Friction:</strong> 25% non-refundable deposit, $50
                  late fee, $30 same-day fee, 72-hour reschedule rule
                  {VER("getmintmobiledetail.com")}. <strong>Strength:</strong>{" "}
                  scale, transparent pricing, deep SEO.{" "}
                  <strong>URL:</strong> getmintmobiledetail.com
                </>
              ),
            },
            {
              k: "2 · Red Clay Detailing & Ceramic Coatings",
              v: (
                <>
                  1768 Camperdown Cir, Decatur 30035 · 5.0★ / 79 reviews{" "}
                  {VER("washindex.com")}. Ceramic and paint focus; strongest
                  fixed-site competitor for correction work.{" "}
                  <strong>URL:</strong> {UNK()}
                </>
              ),
            },
            {
              k: "3 · Hoodiewan’s Mobile Car Detailing",
              v: (
                <>
                  Decatur 30032 · 4.9★ / 78 reviews {VER("washindex.com")}.
                  Mobile, direct competitor for driveway work.{" "}
                  <strong>URL:</strong> {UNK()}
                </>
              ),
            },
            {
              k: "4 · Earl’s Detailing",
              v: (
                <>
                  245 E Trinity Pl, Decatur 30030 · 5.0★ / 16 reviews{" "}
                  {VER("washindex.com")}. Walk-up neighborhood shop, small review
                  base. <strong>URL:</strong> {UNK()}
                </>
              ),
            },
            {
              k: "Pain points (1–3★ mining)",
              v: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>No-shows and lateness</strong> — “They didn’t show
                    up at the scheduled window of time” {VER("yelp.com/brands/a-e-mobile-detailing")};
                    “they never show up… 3 appointments”{" "}
                    {VER("reddit.com/r/Scams/comments/16rqxer")} ; “showed up 3
                    hours late, and immediately upselled”{" "}
                    {VER("yelp.com mobile detailing search")}
                  </li>
                  <li>
                    <strong>Price that moves</strong> — “The detailer never made
                    it clear exactly what services were included before starting
                    the job” {VER("reddit.com/r/AutoDetailing/comments/1rvsvil")} ;
                    “tries to get you to pay double”{" "}
                    {VER("reddit.com/r/Scams/comments/1aqqm1q")}
                  </li>
                  <li>
                    <strong>Rushed work</strong> — “he was just trying to get it
                    done because he was cold”{" "}
                    {VER("reddit.com/r/AutoDetailing/comments/1rvsvil")} ; a
                    rush-rescheduled job “was so rushed”{" "}
                    {VER("reddit.com/r/AutoDetailing/comments/1b1sckw")}
                  </li>
                  <li>
                    <strong>Missed promise on timing</strong> — “I paid for a
                    rush service and expected to have the work done on Friday…
                    they would have to rearrange schedules”{" "}
                    {VER("nationaldetailpros.com/georgia/decatur")}
                  </li>
                </ul>
              ),
            },
            {
              k: "What 5★ reviews value",
              v: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    On time + professional — “arrived right on time and were
                    very professional” {VER("everydetail.co")}
                  </li>
                  <li>
                    Flexibility — “went out of their way to accommodate my
                    schedule” {VER("everydetail.co")}
                  </li>
                  <li>
                    Price honesty — “The price was reasonable” {VER("everydetail.co")} ;
                    “They charged me exactly what the estimate was”{" "}
                    {VER("yelp.com/brands/a-e-mobile-detailing")}
                  </li>
                  <li>
                    Communication — “They texted ahead of time to let me know
                    that they were on their way”{" "}
                    {VER("yelp.com/brands/a-e-mobile-detailing")}
                  </li>
                  <li>
                    Transformation — “My 11 year-old car looks brand new”
                    {VER("everydetail.co")}
                  </li>
                </ul>
              ),
            },
          ]}
        />

        <Field
          label="Stage 3 · Gaps & positioning"
          rows={[
            {
              k: "Weaknesses, ranked bluntly",
              v: (
                <ol className="list-decimal space-y-2 pl-5">
                  <li>
                    No published price for four of six services — the #1
                    friction in this category, and the one thing the market
                    leader does publish.
                  </li>
                  <li>
                    Review volume far behind Mint (170+ vs 1,890) — losing the
                    map-pack trust test on count alone.
                  </li>
                  <li>
                    Weekday hours start 2:00 PM {VER("yelp/mapquest")}{" "}
                    {INF()} — misses morning searchers who want an answer now.
                  </li>
                  <li>No guarantee, no published deposit/cancellation terms.</li>
                  <li>
                    Two different contact emails across brief and site
                    {VER("everydetail.co")}.
                  </li>
                </ol>
              ),
            },
            {
              k: "Unclaimed positions",
              v: (
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>Price-in-writing before booking.</strong> Mint
                    publishes prices but takes a 25% non-refundable deposit to
                    hold one; no local competitor promises a personalized number
                    back with zero commitment.
                  </li>
                  <li>
                    <strong>Quiet, self-powered arrival.</strong> 100% electric
                    rigs mean no generator noise in a residential driveway —
                    claimed by no competitor found.
                  </li>
                  <li>
                    <strong>Student-run as a trust story, not an excuse.</strong>
                    Nobody else in Decatur is selling supervised students plus
                    corporate-grade proof.
                  </li>
                </ul>
              ),
            },
            {
              k: "Positioning statement (one)",
              v: (
                <p className="border-l-4 border-stamp pl-4 text-[16px]">
                  For Decatur drivers who don&apos;t want to lose a Saturday at
                  a shop, <strong>Every Detail</strong> is the mobile detailing
                  crew that sends your exact price before anything is booked —
                  a 5.0-star, student-run team that arrives on time with its own
                  water and power.
                </p>
              ),
            },
            {
              k: "Core offer (one)",
              v: (
                <p className="border-l-4 border-stamp pl-4 text-[16px]">
                  <strong>“Text the year, make and model — get your exact price
                  back before you book. No deposit.”</strong>{" "}
                  Justified by: the loudest complaint across category reviews is
                  a price that appears or grows in the driveway; Mint&apos;s
                  deposit is the friction to exploit; Every Detail already
                  claims to show pricing online{" "}
                  {VER("everydetail.co")} so the offer is an extension of an
                  existing promise, not a new one.
                </p>
              ),
            },
            {
              k: "Conversion actions",
              v: (
                <>
                  <p>
                    <strong>Primary:</strong> submit the 4-field price request
                    (&ldquo;Text me my price&rdquo;) — it captures the vehicle,
                    which makes the follow-up quote concrete and bookable.
                  </p>
                  <p className="mt-2">
                    <strong>Secondary (one only):</strong> tap-to-call{" "}
                    (404) 855-0672, always visible in the sticky mobile bar.
                  </p>
                </>
              ),
            },
          ]}
        />

        <Field
          label="Checkpoint · Unknowns the owner must supply"
          rows={[
            {
              k: "Blocking",
              v: (
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Logo file (SVG or PNG, transparent) — placeholder in use</li>
                  <li>Real photos/video — current images are generated stand-ins</li>
                  <li>Current Google review count and rating (counts conflict: 56 / 99 / 135 / 170+)</li>
                  <li>Package prices for Maintenance, Premium, Factory Reset, Detail+</li>
                  <li>Descriptions for Factory Reset and Detail+</li>
                  <li>Guarantee wording and sign-off (block marked “Not approved”)</li>
                  <li>Hours: confirm 2:00 PM–8:30 PM weekdays</li>
                  <li>Confirm lead email: booking@cleanonscene.com vs hello@everydetail.co</li>
                  <li>Weather policy, time-on-site per package, “do I need to be there?” answer</li>
                </ul>
              ),
            },
            {
              k: "Nice to have",
              v: (
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>License / insurance number if one exists</li>
                  <li>Full review text + Google review links for attribution</li>
                  <li>Years in business and founding story</li>
                  <li>Payment methods beyond Zelle {VER("yelp")}</li>
                </ul>
              ),
            },
          ]}
        />

        <Field
          label="Stage 4 · What was built"
          rows={[
            {
              k: "Page",
              v: (
                <>
                  One page, nine numbered sections in job-ticket order: hero →
                  friction → services → proof → why us → process → risk
                  reversal → FAQ → book. Mobile-first, sticky call/price bar,
                  semantic HTML, lazy-loaded images with alt text, focus-visible
                  states, prefers-reduced-motion honoured, LocalBusiness JSON-LD
                  from verified data only, title “Mobile Car Detailing in
                  Decatur, GA | Every Detail”.
                </>
              ),
            },
            {
              k: "Backend",
              v: (
                <>
                  <code>POST /api/lead</code> validates and writes to a Drizzle
                  Postgres table <code>leads</code>; errors surface a fallback
                  that sends the visitor to the phone number instead of a dead
                  end.
                </>
              ),
            },
          ]}
        />

        <Field
          label="Stage 5 · A/B test plan (ranked by expected impact)"
          rows={[
            {
              k: "Test 1",
              v: (
                <>
                  <strong>Hero CTA label:</strong> “Get my exact price” vs
                  “Text your car, get a price” vs call-first “Call for a price”.
                  Rationale: the label is the whole promise of the offer, and
                  call-vs-form ordering changes which conversion you optimise.{" "}
                  {INF()} Expected: largest single lever on form submits.
                </>
              ),
            },
            {
              k: "Test 2",
              v: (
                <>
                  <strong>Show one published price in the services table</strong>
                  (“Maintenance from $___” once the owner supplies it) vs
                  “Priced for your vehicle”. Rationale: price visibility is the
                  #1 gap vs the market leader. {INF()} Expected: second-largest
                  lift, plus fewer price-shopping bounces.
                </>
              ),
            },
            {
              k: "Test 3",
              v: (
                <>
                  <strong>Risk-reversal block placement:</strong> guarantee
                  under the hero vs in section 07 only (once approved).
                  Rationale: no-show fear is the top category complaint; putting
                  the promise early should lift qualified calls.{" "}
                  {INF()} Blocked until the owner signs the wording.
                </>
              ),
            },
          ]}
        />

        <Field
          label="Stage 5 · Tracking plan"
          rows={[
            {
              k: "Events already firing",
              v: (
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <code>page_view</code> — every load
                  </li>
                  <li>
                    <code>call_click</code> — with location: hero, services,
                    quote_block, sticky_bar, footer, footer_address
                  </li>
                  <li>
                    <code>cta_click</code> — with location + cta
                  </li>
                  <li>
                    <code>email_click</code>
                  </li>
                  <li>
                    <code>form_submit</code> / <code>form_error</code> (with
                    step) / <code>lead_created</code> (the conversion)
                  </li>
                  <li>
                    <code>faq_open</code> — which objections actually get read
                  </li>
                </ul>
              ),
            },
            {
              k: "Where they land",
              v: (
                <>
                  Pushed to <code>window.dataLayer</code> (ready for
                  Google&nbsp;Tag&nbsp;Manager / GA4) and mirrored in{" "}
                  <code>window.__events</code> for a quick console check.
                  Server-side, every <code>lead_created</code> is a row in Postgres.
                </>
              ),
            },
            {
              k: "Also connect",
              v: (
                <>
                  Google Ads call tracking (call extension + landing page
                  tracking template) for the shared traffic source, and GA4
                  enhanced-conversion-style validation once the form posts
                  server-side.
                </>
              ),
            },
            {
              k: "Benchmarks",
              v: (
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    Landing page median, all industries: <strong>6.6%</strong>{" "}
                    — Unbounce Conversion Benchmark Report (41,000 pages, 464M
                    visits).
                  </li>
                  <li>
                    Professional services landing pages: <strong>6.1%</strong>{" "}
                    median — Unbounce.
                  </li>
                  <li>
                    Automotive repair/service/parts, search ads:{" "}
                    <strong>14.67%</strong> — WordStream by LocaliQ.
                  </li>
                  <li>
                    All-industry Google Ads average: 7.52% (2025) / 8.18% (2026)
                    — WordStream by LocaliQ.
                  </li>
                  <li>
                    <strong>Target for this page:</strong> 8–12% of unique
                    visitors convert (form submit or call click), rising to 15%+
                    once prices are published. <Tag kind="i">estimate</Tag>{" "}
                    — no public benchmark exists for mobile detailing landing
                    pages specifically.
                  </li>
                </ul>
              ),
            },
          ]}
        />

        <section className="border-t-2 border-ink pt-5">
          <h2 className="font-mono text-[11px] tracking-[0.24em] text-stamp uppercase">
            Why this page should outperform the current one
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.7]">
            <p>
              <strong>1. The offer appears in the first screen.</strong> The
              current hero gives a tagline, a vehicle search and two badges
              before a number or a human. This one states the exchange — send
              the car, get the price — plus a tap-to-call button and a stamped
              5.0 / 170+ trust line. {INF()}
            </p>
            <p>
              <strong>2. It answers the three complaints the category actually
              gets punished for.</strong> No-shows, moving prices and rushed
              jobs dominate 1–3★ reviews across local detailing; each has a
              dedicated block with the complaint quoted and sourced.
            </p>
            <p>
              <strong>3. Friction is capped at four fields.</strong> No
              deposit, no multi-step wizard, no account — against a competitor
              that asks for 25% up front {VER("getmintmobiledetail.com")}.
            </p>
            <p>
              <strong>4. Every claim is sourced and honest.</strong> Unverified
              items are visibly marked, so nothing on the page can become a
              complaint later — and the owner knows exactly what to fill in.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
