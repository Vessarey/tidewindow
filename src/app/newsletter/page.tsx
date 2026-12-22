import type { Metadata } from "next";
import { getIndex, fmtDate, fmtStamp } from "@/lib/windows";
import EmailSignup from "@/components/email-signup";

export const metadata: Metadata = {
  title: "The Minus Tide Alert — newsletter updates",
  description:
    "Modeled tide intervals, daylight overlap and recent sightings across our covered coasts. Newsletter delivery is currently paused for review.",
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
        Ranked tide intervals, daylight overlap and recent sightings across our covered coasts.
        Delivery is paused for an accuracy review. You can still join the list.
      </p>

      <EmailSignup
        source="landing"
        headline="Join the list"
        blurb="Join for updates when delivery resumes. No spam, unsubscribe anytime."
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
          Modeled tide intervals can extend after dark. Scores do not assess waves, coastal hazards or official access;
          the interval is not an opening schedule or a walkable period. See the{" "}
          <a href="https://www.weather.gov/safety/ripcurrent-forecasts">NWS beach forecasts</a>{" "}
          and the destination&apos;s official hours and closure notices.
        </p>
        <p className="mt-4 text-[0.9rem] text-ink-soft">
          Each issue covers the seven days ahead, grouped by region — plus research-grade iNaturalist observations
          logged near the week&apos;s highest-scoring station. Reading time: about two minutes.
        </p>
      </div>
    </div>
  );
}
