import PredictionNotice from "@/components/prediction-notice";
import { fmtPredictionTiming, fmtSunEdge } from "@/lib/format";
import Link from "next/link";
import AccessNotice from "@/components/access-notice";
import { accessClosure, visitWindows } from "@/lib/access.mjs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndex, getStationData, fmtMonth, fmtStamp, fmtDate } from "@/lib/windows";
import { PUBLISHED_MONTHS } from "@/lib/rollout";
import { WindowTable, TideTable, StationChip, ScoreBadge } from "@/components/window-bits";
import CalendarGate from "@/components/calendar-gate";
import EmailSignup from "@/components/email-signup";
import { getStationGuide } from "@/lib/content";
import { BreadcrumbJsonLd, StationDatasetJsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  const { stations } = getIndex();
  return stations.flatMap((s) => PUBLISHED_MONTHS.map((month) => ({ state: s.stateSlug, slug: s.slug, month })));
}

const bandColor: Record<string, string> = {
  Exceptional: "var(--color-gold)",
  Great: "var(--color-kelp)",
  Good: "#7fb8ae",
  Fair: "var(--color-sand)",
  Skip: "#d7dedb",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string; month: string }> }): Promise<Metadata> {
  const { slug, month } = await params;
  const { stations } = getIndex();
  const s = stations.find((x) => x.slug === slug);
  if (!s || !PUBLISHED_MONTHS.includes(month)) return {};
  const socialImage = `/og/stations/${s.slug}.png`;
  let description = `Complete high and low tide times for ${s.name} in ${fmtMonth(month)}, plus daylight tide-pool windows scored from NOAA station ${s.noaaId}. Printable.`;
  try {
    const monthWindows = getStationData(slug).windows.filter((w) => w.date.startsWith(month));
    const lowest = [...monthWindows].sort((a, b) => a.lowHeight - b.lowHeight)[0];
    const daylightMinus = monthWindows.filter((w) => w.isMinusTide && w.daylightMin >= 30).length;
    if (lowest) {
      description = `${fmtMonth(month)} high and low tide chart for ${s.name}, NOAA ${s.noaaId}: lowest qualifying tide ${lowest.lowHeight.toFixed(1)} ft on ${fmtDate(lowest.date)} at ${lowest.lowTimeLocal}; ${daylightMinus} minus-tide windows with at least 30 minutes of daylight overlap.`;
    }
  } catch {
    // fall back to the generic description if station data is unavailable
  }
  return {
    title: `${s.name} Tide Chart, ${fmtMonth(month)}: Low Tide Times and Daylight Windows`,
    description,
    alternates: { canonical: "./" },
    openGraph: { images: [{ url: socialImage, width: 1200, height: 630, alt: `${s.name} tide chart` }] },
    twitter: { card: "summary_large_image", images: [socialImage] },
  };
}

export default async function MonthPage({ params }: { params: Promise<{ state: string; slug: string; month: string }> }) {
  const { state, slug, month } = await params;
  if (!PUBLISHED_MONTHS.includes(month)) notFound();
  let data;
  try {
    data = getStationData(slug);
  } catch {
    notFound();
  }
  const s = data.station;
  if (s.stateSlug !== state) notFound();

  const monthWindows = data.windows.filter((w) => w.date.startsWith(month));
  const daylight = monthWindows.filter((w) => !w.night && w.daylightMin >= 30);
  const minus = monthWindows.filter((w) => w.isMinusTide);
  const daylightMinus = minus.filter((w) => w.daylightMin >= 30);
  const best = visitWindows(s.slug, [...daylight]).sort((a, b) => b.score - a.score)[0];
  const monthTides = (data.tides ?? []).filter((t) => t.date.startsWith(month));

  // month grid
  const [y, m] = month.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const byDay = new Map<number, (typeof monthWindows)[number]>();
  for (const w of monthWindows) {
    const day = +w.date.slice(8, 10);
    const cur = byDay.get(day);
    if (!cur || w.score > cur.score) byDay.set(day, w);
  }

  const idx = PUBLISHED_MONTHS.indexOf(month);
  const prev = idx > 0 ? PUBLISHED_MONTHS[idx - 1] : null;
  const next = idx < PUBLISHED_MONTHS.length - 1 ? PUBLISHED_MONTHS[idx + 1] : null;
  const guide = getStationGuide(slug);

  // Station-local current month at data-refresh time; months before it are
  // finished and render as an honest archive rather than a planning page.
  const currentMonth = new Intl.DateTimeFormat("en-CA", {
    timeZone: s.tz,
    year: "numeric",
    month: "2-digit",
  }).format(new Date(data.generatedAt));
  const isPast = month < currentMonth;
  const planMonth = PUBLISHED_MONTHS.find((m) => m >= currentMonth) ?? PUBLISHED_MONTHS[PUBLISHED_MONTHS.length - 1];

  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: "Beaches", path: "/beaches/" },
          { name: s.stateName, path: `/beaches/${s.stateSlug}/` },
          { name: s.name, path: `/beaches/${s.stateSlug}/${s.slug}/` },
          { name: fmtMonth(month), path: `/beaches/${s.stateSlug}/${s.slug}/${month}/` },
        ]}
      />
      <StationDatasetJsonLd station={s} generatedAt={data.generatedAt} />

      <nav className="text-[0.85rem] text-ink-soft no-print">
        <Link href="/beaches/" className="hover:text-anemone">Beaches</Link> /{" "}
        <Link href={`/beaches/${s.stateSlug}/`} className="hover:text-anemone">{s.stateName}</Link> /{" "}
        <Link href={`/beaches/${s.stateSlug}/${s.slug}/`} className="hover:text-anemone">{s.name}</Link> / {fmtMonth(month)}
      </nav>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl sm:text-4xl">
          {s.name}: {fmtMonth(month)} low tide calendar
        </h1>
        <StationChip noaaId={s.noaaId} />
      </div>

      {isPast && (
        <div className="mt-4 rounded-lg border border-ink/15 bg-white/60 p-4 text-[0.95rem]">
          <strong>{fmtMonth(month)} has ended.</strong> The tables below stay up as a record of what the tide did.
          Planning a visit? See the{" "}
          <Link href={`/beaches/${s.stateSlug}/${s.slug}/${planMonth}/`} className="underline">
            {fmtMonth(planMonth)} calendar
          </Link>{" "}
          or the{" "}
          <Link href={`/beaches/${s.stateSlug}/${s.slug}/`} className="underline">
            {s.name} station page
          </Link>{" "}
          for upcoming windows.
        </div>
      )}

      <AccessNotice slug={s.slug} />
      <PredictionNotice />
      <div className="answer-box">
        <span className="stamp">Computed {fmtStamp(data.generatedAt)} · NOAA station {s.noaaId}</span>
        <p>
          {fmtMonth(month)} {isPast ? "gave" : "gives"} {s.name} <strong className="num">{monthWindows.length}</strong>{" "}
          low tide{monthWindows.length === 1 ? "" : "s"} under +1.0
          ft, of which <strong className="num">{daylightMinus.length}</strong>{" "}
          {daylightMinus.length === 1 ? (isPast ? "had a minus-tide window" : "has a minus-tide window") : isPast ? "had minus-tide windows" : "have minus-tide windows"} with at least 30 minutes of daylight overlap.
          {best && (
            <>
              {" "}The month&apos;s best window {isPast ? "was" : "is"} <strong>{fmtDate(best.date)} ({best.weekday})</strong> — a{" "}
              <strong className="num">{best.lowHeight.toFixed(1)} ft</strong> low at{" "}
              <strong className="num">{best.lowTimeLocal}</strong> ({fmtSunEdge(best)}). {fmtPredictionTiming(best)}{" "}
              <ScoreBadge w={best} />
            </>
          )}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1" role="img" aria-label={`Calendar heatmap of window quality for ${fmtMonth(month)}`}>
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} className="text-center font-mono text-[0.7rem] text-ink-soft">{d}</div>
        ))}
        {Array.from({ length: firstDow }).map((_, i) => (
          <div key={`pad-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const w = byDay.get(day);
          const closure = accessClosure(s.slug, `${month}-${String(day).padStart(2, "0")}`);
          const color = w && !w.night && !closure ? bandColor[w.band] : "#e7ece9";
          return (
            <div
              key={day}
              className="heatmap-cell"
              style={{ background: color }}
              title={closure ?? (w ? `${w.date}: ${w.lowHeight.toFixed(1)} ft at ${w.lowTimeLocal} — score ${w.score} (${w.band})` : `${month}-${String(day).padStart(2, "0")}: no window below +1.0 ft`)}
            >
              <span className={w && (w.band === "Great" || w.band === "Exceptional") ? "font-bold" : ""}>{day}{closure ? " ×" : ""}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-1 text-[0.78rem] text-ink-soft">
        Day color = best window that day: gold Exceptional · deep green Great · sea-green Good · sand Fair · grey none/night; × marks a known closed date.
      </p>

      <h2 className="mt-8 text-2xl">Every window in {fmtMonth(month)}</h2>
      <p className="mb-3 mt-1 text-[0.9rem] text-ink-soft">Heights in feet MLLW. ✳ = federal holiday. Night lows score 0.</p>
      <WindowTable stationSlug={s.slug} windows={monthWindows} />

      <details className="mt-8 rounded-lg border border-ink/15 bg-white/60 p-4" open={monthTides.length <= 40}>
        <summary className="cursor-pointer font-semibold">
          Full {fmtMonth(month)} high and low tide table ({monthTides.length} events)
        </summary>
        <p className="mb-3 mt-3 text-[0.9rem] text-ink-soft">
          Every NOAA-published high and low for station {s.noaaId}, in local time and feet MLLW. Use this complete
          chart for water-level timing; use the scored table above to decide when the shore is both low enough and light.
        </p>
        <TideTable stationSlug={s.slug} tides={monthTides} caption={`NOAA ${s.noaaId} predictions · ${fmtMonth(month)}`} />
      </details>

      <div className="no-print mt-6 flex flex-wrap items-center gap-3">
        <CalendarGate stationSlug={s.slug} stationName={s.name} source="month_gate" />
        {prev && (
          <Link className="btn btn-quiet" href={`/beaches/${s.stateSlug}/${s.slug}/${prev}/`}>
            ← {fmtMonth(prev)}
          </Link>
        )}
        {next && (
          <Link className="btn btn-quiet" href={`/beaches/${s.stateSlug}/${s.slug}/${next}/`}>
            {fmtMonth(next)} →
          </Link>
        )}
      </div>

      <div className="no-print mt-8">
        <h2 className="text-2xl">Plan a visit</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.95rem]">
          {guide && (
            <li>
              Field guide: <Link href={`/guides/${guide.slug}/`} className="underline">{guide.title}</Link> — where to
              park, what the access rules are, and what lives in these pools.
            </li>
          )}
          <li>
            The <Link href="/tools/tide-window-finder/" className="underline">Tide Window Finder</Link> turns any date
            above into a comparison of modeled intervals for {s.name}.
          </li>
          <li>
            Fixed travel dates? The <Link href="/tools/trip-picker/" className="underline">Trip Picker</Link> finds the
            best stretch of days across every station we cover.
          </li>
        </ul>
      </div>

      <div className="no-print">
        <EmailSignup
          source="month_page"
          headline={`Never miss a ${s.name} window`}
          blurb="Modeled tide intervals, daylight overlap and recent sightings across our covered coasts. Delivery is paused for an accuracy review."
          cta="Join the list"
        />
      </div>

      <p className="mt-8 text-[0.85rem] text-ink-soft">
        Predictions are astronomical forecasts, not observations — wind and pressure change actual water levels.
        Method: {data.method === "hourly-interpolation" ? "hourly NOAA series, linear-interpolated crossings" : "cosine interpolation between NOAA high/low events"}, rounded to 5 minutes. Full details on the{" "}
        <Link href="/methodology/" className="underline">methodology page</Link>.
      </p>
    </div>
  );
}
