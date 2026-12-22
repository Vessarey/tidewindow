export default function PredictionNotice() {
  return (
    <div className="my-4 max-w-2xl rounded-md border border-ink/20 bg-foam-deep/60 p-3 text-[0.85rem] text-ink-soft">
      <p>Intervals show predicted tide levels below +1.0 ft MLLW. Daylight overlap is only the portion between sunrise and sunset; the low or part of the interval can be after dark. Scores do not assess waves, coastal hazards, route access or opening hours.</p>
      <p className="mt-2">The National Weather Service advises: <q>Before leaving for the beach, check the official surf zone forecast and/or beach advisories and closings.</q>{" "}<a href="https://www.weather.gov/safety/beach" className="underline">NWS beach guidance</a>. Check the land manager&apos;s current access notices separately.</p>
    </div>
  );
}
