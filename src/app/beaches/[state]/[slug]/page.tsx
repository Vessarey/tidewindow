import PredictionNotice from "@/components/prediction-notice";
import { fmtPredictionTiming, fmtSunEdge } from "@/lib/format";
import Link from "next/link";
import AccessNotice from "@/components/access-notice";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndex, getStationData, upcomingWindows, fmtDate, fmtMonth, fmtStamp } from "@/lib/windows";
import { PUBLISHED_MONTHS } from "@/lib/rollout";
import { WindowTable, TideTable, ScoreBadge, StationChip } from "@/components/window-bits";
import TideCurve from "@/components/tide-curve";
import CalendarGate from "@/components/calendar-gate";
import EmailSignup from "@/components/email-signup";
import { BreadcrumbJsonLd, FaqJsonLd, StationDatasetJsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  const { stations } = getIndex();
  return stations.map((s) => ({ state: s.stateSlug, slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string; slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { stations } = getIndex();
  const s = stations.find((x) => x.slug === slug);
  if (!s) return {};
  const best = s.best30[0];
  const socialImage = `/og/stations/${s.slug}.png`;
  return {
    // The station id stays in the description and on the page (StationChip,
    // tables, FAQ) but not in <title>: with it there, the 2026-09-02 GSC audit
    // found pillar-point-ca drawing 924 impressions / 0 clicks, every revealed
    // query a NOAA station-metadata lookup ("noaa station 9414131 …", mostly
    // for 2025 dates) that only ever clicks through to tidesandcurrents.noaa.gov.
    title: `${s.name} tide chart — next highs, lows & tide-pool times`,
    description: `${best ? `Next good low tide at ${s.name}: ${fmtDate(best.date)}, ${best.lowHeight.toFixed(1)} ft at ${best.lowTimeLocal}. ` : ""}Daily high and low tide times plus ranked daylight tide-pool windows from NOAA station ${s.noaaId}.`,
    alternates: { canonical: "./" },
    openGraph: { images: [{ url: socialImage, width: 1200, height: 630, alt: `${s.name} tide chart` }] },
    twitter: { card: "summary_large_image", images: [socialImage] },
  };
}

export default async function StationPage({ params }: { params: Promise<{ state: string; slug: string }> }) {
  const { state, slug } = await params;
  let data;
  try {
    data = getStationData(slug);
  } catch {
    notFound();
  }
  const s = data.station;
  if (s.stateSlug !== state) notFound();

  const next30 = upcomingWindows(data, 30);
  const next90 = upcomingWindows(data, 90);
  const best = [...next30].sort((a, b) => b.score - a.score)[0] ?? [...next90].sort((a, b) => b.score - a.score)[0];
  const months = PUBLISHED_MONTHS;
  const minusCount = next30.filter((w) => w.isMinusTide).length;
  const daylightMinus = next30.filter((w) => w.isMinusTide && w.daylightMin >= 30).length;
  const nextTides = (data.tides ?? [])
    .filter((t) => t.time >= data.generatedAt && t.time < data.generatedAt + 7 * 86400_000)
    .slice(0, 32);

  const faq = [
    {
      q: `When is the next good low tide at ${s.name}?`,
      a: best
        ? `${fmtDate(best.date)} (${best.weekday}): a ${best.lowHeight.toFixed(1)} ft low at ${best.lowTimeLocal}, ${fmtPredictionTiming(best)} Low: ${fmtSunEdge(best)} — score ${best.score}/100. Computed from NOAA station ${s.noaaId} predictions.`
        : `No qualifying daylight window in the next 90 days of NOAA station ${s.noaaId} predictions — check the monthly calendars for the next dates.`,
    },
    {
      q: `How low does the tide need to be at ${s.name}?`,
      a: `Tidewindow counts a window whenever the predicted height falls below +1.0 ft MLLW, and scores depth from +0.5 ft (0 points) to −2.0 ft (50 points). The lower the tide, the more of the intertidal zone is exposed — minus tides (below 0 ft) are when ${s.spots[0]} is at its best.`,
    },
    {
      q: `How many minus-tide windows overlap daylight at ${s.name} in the next 30 days?`,
      a: `${daylightMinus} of the next 30 days' ${minusCount} ${s.slug === "san-diego-ca" ? "visit-eligible " : ""}minus-tide windows overlap daylight by at least 30 minutes, as of ${fmtStamp(data.generatedAt)}. This does not mean the low itself occurs in daylight. The full list is in the table above.`,
    },
  ];

  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: "Beaches", path: "/beaches/" },
          { name: s.stateName, path: `/beaches/${s.stateSlug}/` },
          { name: s.name, path: `/beaches/${s.stateSlug}/${s.slug}/` },
        ]}
      />
      <StationDatasetJsonLd station={s} generatedAt={data.generatedAt} />
      <FaqJsonLd faq={faq} />

      <nav className="text-[0.85rem] text-ink-soft">
        <Link href="/beaches/" className="hover:text-anemone">Beaches</Link> /{" "}
        <Link href={`/beaches/${s.stateSlug}/`} className="hover:text-anemone">{s.stateName}</Link> / {s.name}
      </nav>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl sm:text-4xl">{s.name} tide windows</h1>
        <StationChip noaaId={s.noaaId} />
      </div>
      <p className="mt-2 max-w-2xl text-ink-soft">{s.blurb}</p>
      <p className="mt-1 text-[0.9rem] text-ink-soft">
        Covers: {s.spots.join(" · ")}
      </p>

      <AccessNotice slug={s.slug} />
      <PredictionNotice />
      <div className="answer-box">
        <span className="stamp">Next best window · computed {fmtStamp(data.generatedAt)}</span>
        {best ? (
          <p className="text-lg">
            <strong>
              {fmtDate(best.date)} ({best.weekday})
            </strong>
            : the tide bottoms at <strong className="num">{best.lowHeight.toFixed(1)} ft</strong> at{" "}
            <strong className="num">{best.lowTimeLocal}</strong> ({fmtSunEdge(best)}). {fmtPredictionTiming(best)}{" "}
            <ScoreBadge w={best} />
            {best.conditions && (
              <span className="mt-1 block text-[0.9rem] text-ink-soft">
                Forecast near the low: {best.conditions.forecast}, {best.conditions.tempF}°F (as of{" "}
                {fmtStamp(best.conditions.asOf)} — predictions aren&apos;t observations; check conditions before you
                go).
              </span>
            )}
          </p>
        ) : (
          <p>No qualifying daylight windows in the next 90 days — see the monthly calendars below for the next dates.</p>
        )}
      </div>

      {best && <TideCurve window={best} />}

      <h2 className="mt-10 text-2xl">{s.slug === "san-diego-ca" ? "Every predicted low-tide window, next 30 days" : "Every qualifying low-tide window, next 30 days"}</h2>
      <p className="mb-3 mt-1 text-[0.9rem] text-ink-soft">
        Heights in feet MLLW from NOAA station {s.noaaId} ({s.officialName}) predictions
        {s.kind === "subordinate" ? ", window bounds cosine-interpolated" : ""}. Includes daytime and night windows;
        see the Daylight column. ✳ = federal holiday.
      </p>
      <WindowTable stationSlug={s.slug} windows={data.windows.filter((w) => w.lowTime > data.generatedAt && w.lowTime < data.generatedAt + 30 * 86400_000)} />

      <h2 className="mt-10 text-2xl">Next 7 days of high and low tides</h2>
      <p className="mb-3 mt-1 text-[0.9rem] text-ink-soft">
        The complete high/low sequence from NOAA station {s.noaaId}, in local time. Tidewindow&apos;s scored table
        above is the smaller decision set: lows under +1.0 ft with a usable shoreline window.
      </p>
      <TideTable stationSlug={s.slug} tides={nextTides} caption={`NOAA ${s.noaaId} predictions · feet MLLW · local time`} />

      <div className="mt-6">
        <CalendarGate stationSlug={s.slug} stationName={s.name} source="station_gate" />
      </div>

      <h2 className="mt-10 text-2xl">Monthly calendars</h2>
      <p className="mt-1 flex flex-wrap gap-2">
        {months.map((m) => (
          <Link key={m} href={`/beaches/${s.stateSlug}/${s.slug}/${m}/`} className="btn btn-quiet !px-3 !py-1.5 text-[0.85rem]">
            {fmtMonth(m)}
          </Link>
        ))}
      </p>

      {data.species && data.species.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl">What&apos;s in the pools right now</h2>
          <p className="mt-1 text-[0.9rem] text-ink-soft">
            Research-grade observations within 5 km in the last 60 days, via{" "}
            <a className="underline" href="https://www.inaturalist.org" rel="noopener">iNaturalist</a> (data ©
            contributors, CC BY-NC).
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="data-table max-w-xl">
              <thead>
                <tr><th>Species</th><th>Scientific name</th><th>Observations</th></tr>
              </thead>
              <tbody>
                {data.species.map((sp) => (
                  <tr key={sp.scientificName}>
                    <td>{sp.commonName ?? "—"}</td>
                    <td className="italic">{sp.scientificName}</td>
                    <td className="num">{sp.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <hr className="waterline" />

      <section className="prose">
        <h2>Quick answers</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <p className="text-[0.85rem] text-ink-soft">
          Safety: tide predictions are astronomical forecasts, not observations — wind and swell change actual water
          levels. Follow posted rules at protected areas, and never turn your back on the ocean. See{" "}
          <Link href="/methodology/">our methodology</Link> for exactly how windows and scores are computed.
        </p>
      </section>

      <EmailSignup
        source="station"
        headline={`Never miss a ${s.name} window`}
        blurb="Modeled tide intervals, daylight overlap and recent sightings across our covered coasts. Delivery is paused for an accuracy review."
        cta="Join the list"
      />
    </div>
  );
}
