import type { Metadata } from "next";
import { getIndex, fmtDate, fmtStamp } from "@/lib/windows";
import EmailSignup from "@/components/email-signup";

export const metadata: Metadata = {
  title: "The Minus Tide Alert — one useful email a week",
  description:
    "One weekly email: the week's Good-or-better daylight tide windows across our covered coasts, plus recent sightings logged near the week's best station.",
  alternates: { canonical: "./" },
};

export default function Newsletter() {
  const { generatedAt, stations } = getIndex();
  const west = stations.filter((s) => s.region === "outer-coast-nw").flatMap((s) => s.best30.map((w) => ({ s, w })));
  const sample = west.sort((a, b) => b.w.score - a.w.score).slice(0, 3);

  return (
    <div>
      <h1 className="text-3xl sm:text-4xl">The Minus Tide Alert</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">
        One email a week: the exact hours your coast is worth the drive — computed from NOAA data, never padded.
        Issues go out every Thursday; join now and the next one is yours.
      </p>

      <EmailSignup
        source="landing"
        headline="Join the list"
        blurb="Weekly ranked windows across our covered coasts · recent sightings logged near the week's best station · a quiet-week note when nothing reaches Good. No spam, unsubscribe anytime."
        cta="Subscribe"
      />

      <h2 className="mt-10 text-2xl">What an issue looks like</h2>
      <div className="mt-4 max-w-2xl rounded-lg border border-ink/20 bg-white/70 p-6">
        <p className="mono text-[0.72rem] uppercase tracking-wider text-ink-soft">Sample entries · Washington and Oregon outer-coast stations · computed {fmtStamp(generatedAt)}</p>
        <h3 className="mt-2 text-xl">Upcoming tide windows</h3>
        {sample.map(({ s, w }) => (
          <p key={`${s.slug}-${w.lowTime}`} className="mt-3 text-[0.95rem]">
            <strong>{s.name}</strong> — {fmtDate(w.date)} ({w.weekday}): {w.lowHeight.toFixed(1)} ft at{" "}
            <span className="num">{w.lowTimeLocal}</span>. Predicted tide interval: {w.windowStartLocal}–{w.windowEndLocal}.
            {" "}Daylight overlap: {w.daylightMin} minutes.
            {w.sunriseLocal && <> Sunrise around {w.sunriseLocal}.</>}
            {w.sunsetLocal && <> Sunset around {w.sunsetLocal}.</>}
            {" "}Score {w.score}/100.
          </p>
        ))}
        <p className="mt-4 text-[0.9rem] text-ink-soft">
          Tide intervals can extend after dark; they are not safe-access hours. Plan visits within daylight and current
          site hours, allowing enough time to be back off the tidal rocks before sunset or closing, whichever is earlier.
          Skip a visit without a safe return margin, and check current access, weather, surf and tides before setting out.
        </p>
        <p className="mt-4 text-[0.9rem] text-ink-soft">
          Each issue covers the seven days ahead, grouped by region — plus research-grade iNaturalist observations
          logged near the week's best station, and nothing else. Reading time: about two minutes.
        </p>
      </div>
    </div>
  );
}
