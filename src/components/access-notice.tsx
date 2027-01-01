import { CABRILLO_ACCESS_SOURCE } from "@/lib/access.mjs";

export default function AccessNotice({ slug }: { slug: string }) {
  if (slug !== "san-diego-ca") return null;
  return <p className="my-3 text-[0.9rem] text-ink-soft">
    <strong>Cabrillo access:</strong> NPS lists tidepool/coastal-area closure at <strong>4:30 PM Pacific</strong>.
    Thanksgiving Day and Christmas Day have no public access.
    Closed holidays remain in tide charts as predictions, but are excluded from visit recommendations and calendar events.
    A modeled tide interval can continue past closing; it does not establish public access.
    Check current park hours and conditions:{" "}
    <a className="underline" href={CABRILLO_ACCESS_SOURCE}>NPS operating hours</a> (checked January 1, 2027).
  </p>;
}
