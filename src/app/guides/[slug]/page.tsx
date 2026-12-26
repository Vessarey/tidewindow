import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticles, getArticle } from "@/lib/content";
import { markdownToHtml } from "@/lib/markdown";
import { fmtDate, getStationData } from "@/lib/windows";
import { ArticleJsonLd, BreadcrumbJsonLd, FaqJsonLd } from "@/components/json-ld";
import EmailSignup from "@/components/email-signup";
import CalendarGate from "@/components/calendar-gate";
import MultiStationGate from "@/components/multi-station-gate";
import ZipJump from "@/components/zip-jump";
import PrintScheduleButton from "@/components/print-schedule-button";
import { absoluteUrl } from "@/lib/site-config";
import printStyles from "./schedule-print.module.css";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const socialImage = `/og/guides/${a.slug}.png`;
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: "./" },
    openGraph: {
      title: a.title,
      description: a.description,
      type: "article",
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      images: [{ url: socialImage, width: 1200, height: 630, alt: a.title }],
    },
    twitter: { card: "summary_large_image", images: [socialImage] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const html = await markdownToHtml(a.body);
  const station = a.station ? getStationData(a.station).station : undefined;
  const gateStations = a.gateStations?.map((slug) => getStationData(slug).station);
  const printableSchedule = a.slug === "king-tides-2026-2027-dates";

  // Contextual links between guides: same category first, then the newest of
  // the rest. Added 2026-09-02 after the GSC audit found 15 guides that Google
  // had discovered but never crawled — sibling links from indexed guides are
  // the one on-site signal that raises a page's crawl priority.
  const others = getAllArticles().filter((x) => x.slug !== a.slug);
  const related = [
    ...others.filter((x) => x.category === a.category),
    ...others.filter((x) => x.category !== a.category),
  ].slice(0, 4);

  return (
    <div className={printableSchedule ? printStyles.schedule : undefined}>
      <ArticleJsonLd article={a} />
      <BreadcrumbJsonLd
        items={[
          { name: "Guides", path: "/guides/" },
          { name: a.title, path: `/guides/${a.slug}/` },
        ]}
      />
      {a.faq && a.faq.length > 0 && <FaqJsonLd faq={a.faq} />}

      <nav className="text-[0.85rem] text-ink-soft">
        <Link href="/guides/" className="hover:text-anemone">Guides</Link> /{" "}
        <Link href={`/guides/category/${a.category}/`} className="hover:text-anemone">
          {a.category.replace(/-/g, " ")}
        </Link>
      </nav>
      <h1 className="mt-2 max-w-3xl text-3xl sm:text-4xl">{a.title}</h1>
      <p className="mono mt-3 text-[0.78rem] text-ink-soft">
        Published <time dateTime={a.date}>{fmtDate(a.date)}</time>
        {a.updated && a.updated !== a.date && (
          <>
            {" "}· updated <time dateTime={a.updated}>{fmtDate(a.updated)}</time>
          </>
        )}{" "}
        · {a.readingMinutes} min read · tide heights and times from NOAA predictions
      </p>

      {printableSchedule && (
        <>
          <PrintScheduleButton />
          <p className={printStyles.printSource}>
            Tidewindow · {absoluteUrl(`/guides/${a.slug}/`)}
          </p>
        </>
      )}

      <article className="prose mt-6" dangerouslySetInnerHTML={{ __html: html }} />

      {a.faq && a.faq.length > 0 && (
        <section className="prose mt-8">
          <h2>Quick answers</h2>
          {a.faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>
      )}

      {a.sources && a.sources.length > 0 && (
        <section className="mt-8 text-[0.85rem] text-ink-soft">
          <h2 className="text-lg">Sources</h2>
          <ul className="mt-2 list-disc pl-6">
            {a.sources.map((s) => (
              <li key={s}>
                <a href={s} rel="noopener" className="break-all underline hover:text-anemone">{s}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {gateStations && gateStations.length > 0 ? (
        <div className="mt-8" data-print-omit>
          <p className="mb-3 text-[0.95rem] text-ink-soft" data-calendar-prompt>
            Tide heights and times above come from NOAA predictions. Take yours with you: each station&apos;s calendar feed puts
            eligible Good-or-better modeled tide intervals in your calendar app, with at least 30 minutes of daylight overlap.
            Intervals can extend after dark and are not access hours. The feed updates as new predictions land.
          </p>
          <MultiStationGate
            stations={gateStations.map((s) => ({ slug: s.slug, name: s.name }))}
            source="article_gate_multi"
          />
        </div>
      ) : station ? (
        <div className="mt-8" data-print-omit>
          <p className="mb-3 text-[0.95rem] text-ink-soft" data-calendar-prompt>
            Tide heights and times above come from NOAA station {station.noaaId} predictions. Take them with you: the{" "}
            {station.name} calendar feed puts eligible Good-or-better modeled tide intervals in your calendar app,
            with at least 30 minutes of daylight overlap. Intervals can extend after dark and are not access hours.
            The feed updates as new predictions land.
          </p>
          <CalendarGate stationSlug={station.slug} stationName={station.name} source="article_gate" />
        </div>
      ) : (
        <EmailSignup
          source="end_article"
          headline="The Minus Tide Alert"
          blurb="Modeled tide intervals, daylight overlap and recent sightings across our covered coasts. Delivery is paused for an accuracy review."
          cta="Join the list"
        />
      )}

      {a.endSignup && (station || (gateStations && gateStations.length > 0)) && (
        <EmailSignup
          source="end_article_gated"
          headline="The Minus Tide Alert"
          blurb="Modeled tide intervals, daylight overlap and recent sightings across our covered coasts. Delivery is paused for an accuracy review."
          cta="Join the list"
        />
      )}

      {related.length > 0 && (
        <section className="mt-8" aria-label="Related guides" data-print-omit>
          <h2 className="text-xl">More guides</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug} className="rounded-lg border border-ink/15 bg-white/60 p-4">
                <Link href={`/guides/${r.slug}/`} className="font-semibold underline decoration-kelp/50 hover:decoration-kelp">
                  {r.title}
                </Link>
                <p className="mt-1 text-[0.88rem] text-ink-soft">{r.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="mt-8 rounded-lg border border-ink/15 bg-foam-deep/60 p-5" aria-label="Planning tools for this guide">
        <h2 className="text-xl">Put this guide to work</h2>
        <div className="mt-3">
          <ZipJump
            origin="guide_footer"
            headline="Check your own dates"
            blurb="Enter a ZIP and the Tide Window Finder shows the next 30 days of scored windows at the nearest covered NOAA station. The lookup runs in your browser — the ZIP is never sent or recorded."
          />
        </div>
        <ul className="mt-3 grid gap-2 text-[0.95rem] sm:grid-cols-2">
          <li>
            <Link href="/tools/tide-window-finder/" className="underline decoration-kelp/50 hover:decoration-kelp">
              Browse all stations in the finder
            </Link>
          </li>
          <li>
            <Link href="/tools/trip-picker/" className="underline decoration-kelp/50 hover:decoration-kelp">
              Compare fixed travel dates
            </Link>
          </li>
          <li>
            <Link href="/calendars/" className="underline decoration-kelp/50 hover:decoration-kelp">
              Add a tide-window calendar
            </Link>
          </li>
          {station && (
            <li>
              <Link href={`/beaches/${station.stateSlug}/${station.slug}/`} className="underline decoration-kelp/50 hover:decoration-kelp">
                Open the full {station.name} tide chart
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
