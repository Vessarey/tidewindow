/**
 * Post-build output gate (runs automatically via npm "postbuild" — locally,
 * in the daily-refresh workflow, and on Vercel; a failure blocks the deploy).
 *
 * The build succeeding is not the same as the pages being right: on
 * 2026-08-31 every published past-month page was live saying "0 low tides"
 * because the windows dataset had rolled past those months while the build
 * stayed green. This gate compares what the templates RENDERED against what
 * the committed data says, so a data/template drift can never ship silently.
 */
import fs from "node:fs";
import { visitWindows, accessClosure } from "../src/lib/access.mjs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out");
const DATA = path.join(ROOT, "public", "data-json");
const PUBLISHED_MONTHS = JSON.parse(
  fs.readFileSync(path.join(ROOT, "src", "lib", "published-months.json"), "utf8")
);

const failures = [];
const fail = (msg) => failures.push(msg);

const index = JSON.parse(fs.readFileSync(path.join(DATA, "index.json"), "utf8"));
const { generatedAt, stations } = index;
for (const s of stations) {
  if (s.slug !== "san-diego-ca") continue;
  const data = JSON.parse(fs.readFileSync(path.join(DATA, "stations", `${s.slug}.json`), "utf8"));
  const upcoming = visitWindows(s.slug, data.windows).filter((w) => w.lowTime > generatedAt);
  s.best30 = upcoming.filter((w) => w.lowTime < generatedAt + 30 * 86400_000).sort((a,b) => b.score-a.score).slice(0,5);
  s.nextWindow = upcoming[0] ?? null;
}

const stripComments = (html) => html.replace(/<!--[\s\S]*?-->/g, "");

// ---------- 1. month pages: rendered numbers must match the data ----------

for (const s of stations) {
  const data = JSON.parse(fs.readFileSync(path.join(DATA, "stations", `${s.slug}.json`), "utf8"));
  for (const w of data.windows) {
    if (!Number.isFinite(w.lowTime) || !Number.isFinite(w.windowStart) || !Number.isFinite(w.windowEnd) ||
        w.windowStart >= w.windowEnd || w.lowTime < w.windowStart - 150_000 || w.lowTime > w.windowEnd + 150_000) {
      fail(`${s.slug}/${w.date}: invalid window duration or low outside bounds (allowing 2.5-minute rounding)`);
    }
  }
  const currentMonth = new Intl.DateTimeFormat("en-CA", {
    timeZone: data.station.tz,
    year: "numeric",
    month: "2-digit",
  }).format(new Date(generatedAt));

  for (const month of PUBLISHED_MONTHS) {
    const page = path.join(OUT, "beaches", s.stateSlug, s.slug, month, "index.html");
    if (!fs.existsSync(page)) {
      fail(`${s.slug}/${month}: page missing from out/`);
      continue;
    }
    const html = stripComments(fs.readFileSync(page, "utf8"));

    const expectedWindows = data.windows.filter((w) => w.date.startsWith(month)).length;
    const m = html.match(/(?:gives|gave)[\s\S]{0,200}?<strong class="num">(\d+)<\/strong>/);
    if (!m) {
      fail(`${s.slug}/${month}: answer-box window count not found in rendered HTML`);
    } else if (Number(m[1]) !== expectedWindows) {
      fail(`${s.slug}/${month}: renders ${m[1]} windows but data has ${expectedWindows}`);
    }

    const expectedTides = data.tides.filter((t) => t.date.startsWith(month)).length;
    const tm = html.match(/high and low tide table \((\d+) events\)/);
    if (!tm) {
      fail(`${s.slug}/${month}: H/L tide table summary not found`);
    } else if (Number(tm[1]) !== expectedTides || expectedTides === 0) {
      fail(`${s.slug}/${month}: H/L table has ${tm[1]} events, data has ${expectedTides} (must be >0)`);
    }

    const shouldBePast = month < currentMonth;
    const hasBanner = html.includes("has ended");
    if (shouldBePast && !hasBanner) fail(`${s.slug}/${month}: past month missing archival banner`);
    if (!shouldBePast && hasBanner) fail(`${s.slug}/${month}: current/future month wrongly shows archival banner`);
  }
}

// ---------- 2. index.json summaries must be forward-looking ----------

for (const s of stations) {
  for (const w of s.best30 ?? []) {
    if (w.lowTime <= generatedAt - 86400_000) {
      fail(`index.json ${s.slug}: best30 contains a past window (${w.date})`);
    }
  }
  if (s.nextWindow && s.nextWindow.lowTime <= generatedAt - 86400_000) {
    fail(`index.json ${s.slug}: nextWindow is in the past (${s.nextWindow.date})`);
  }
}

// ---------- 3. ICS feeds must not contain retroactive events ----------

for (const s of stations) {
  const ics = fs.readFileSync(path.join(ROOT, "public", "ics", `${s.slug}.ics`), "utf8");
  for (const dtstart of ics.match(/DTSTART:(\d{8}T\d{6}Z)/g) ?? []) {
    const iso = dtstart.slice(8).replace(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/, "$1-$2-$3T$4:$5:$6Z");
    if (Date.parse(iso) < generatedAt - 86400_000) {
      fail(`ics ${s.slug}: retroactive VEVENT at ${iso}`);
      break;
    }
  }
}

// ---------- 4. every sitemap URL must exist in out/ ----------

const sitemap = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length < 100) fail(`sitemap has only ${locs.length} URLs (expected 100+)`);
for (const loc of locs) {
  const p = new URL(loc).pathname;
  const file = path.join(OUT, p, "index.html");
  if (!fs.existsSync(file)) fail(`sitemap URL has no built page: ${p}`);
}

// ---------- 5. printable national schedule keeps the complete guide ----------

const scheduleSlug = "king-tides-2026-2027-dates";
for (const slug of fs.readdirSync(path.join(OUT, "guides"))) {
  const file = path.join(OUT, "guides", slug, "index.html");
  if (!fs.existsSync(file)) continue;
  const html = stripComments(fs.readFileSync(file, "utf8"));
  // Calendar descriptions and optional article-specific signups must agree with
  // the corrected exporter and the independent newsletter delivery hold.
  const calendarPrompt = html.match(/<p\b[^>]*data-calendar-prompt[^>]*>([\s\S]*?)<\/p>/)?.[1];
  if (calendarPrompt) {
    for (const text of ["modeled tide intervals", "30 minutes of daylight overlap", "not access hours"])
      if (!calendarPrompt.includes(text)) fail(`${slug}: calendar prompt missing ${text}`);
    if (/arrive.by|walkable/i.test(calendarPrompt)) fail(`${slug}: calendar prompt promises arrival or access`);
  }
  for (const signup of html.matchAll(/<div class="signup-box" data-signup-source="end_article(?:_gated)?">([\s\S]*?)<form/g)) {
    if (!signup[1].includes("Delivery is paused for an accuracy review.")) fail(`${slug}: signup omits delivery hold`);
    if (/each Thursday|every Thursday|arrive.by|walkable/i.test(signup[1])) fail(`${slug}: signup conflicts with hold or modeled intervals`);
  }
  const hasPrintButton = /<button[^>]*>Print this schedule<\/button>/.test(html);
  if (hasPrintButton !== (slug === scheduleSlug)) fail(`${slug}: print opt-in drifted`);
  if (slug !== scheduleSlug) continue;
  const body = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
  if ((body.match(/<table>/g) ?? []).length !== 7 || (body.match(/<tr>/g) ?? []).length !== 84) {
    fail("national schedule: expected all seven tables and 77 data rows plus headers");
  }
  for (const text of ["Predictions are not observations", "after sunset", "park opening hours", "Sources"])
    if (!html.includes(text)) fail(`national schedule: missing context: ${text}`);
}

// ---------- 6. badges describe the ranked result without promising Great ----------

for (const s of stations) {
  const badge = fs.readFileSync(path.join(OUT, "embed-badge", `${s.slug}.html`), "utf8");
  if (badge.includes("Next great low tide")) fail(`${s.slug}: badge labels an unqualified window as great`);
  const best = s.best30[0];
  if (best && (!badge.includes("Best next 30 days:") || !badge.includes(`(score ${best.score})`))) {
    fail(`${s.slug}: badge does not describe its best-30-day score`);
  }
}

// Homepage intervals and daylight durations must remain separately labeled.
// The full below-threshold band may extend past sunset; it is not safe access.
const homeText = stripComments(fs.readFileSync(path.join(OUT, "index.html"), "utf8"))
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
  .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
const homeBest = stations.flatMap((s) => s.best30).sort((a, b) => b.score - a.score).slice(0, 8);
for (const w of homeBest) {
  const interval = `Predicted tide interval: ${w.windowStartLocal}–${w.windowEndLocal}.`;
  const daylight = `Daylight overlap: ${Math.floor(w.daylightMin / 60)}h ${w.daylightMin % 60}m.`;
  if (!homeText.includes(interval) || !homeText.includes(daylight)) fail(`home/${w.date}: interval/daylight labels missing or incorrect`);
}
if (/walkable daylight|\+1\.0 ft walkable|Walkable \d/i.test(homeText)) fail("home: prediction implies safe walking");
if (!homeText.includes("These predictions are not safe access hours.")) fail("home: access distinction missing");
const homeFeatured = homeBest[0];
const homeStation = stations.find((s) => s.best30.some((w) => w.lowTime === homeFeatured?.lowTime));
const homeFullWindow = homeStation && JSON.parse(fs.readFileSync(path.join(DATA, "stations", `${homeStation.slug}.json`), "utf8"))
  .windows.find((w) => w.lowTime === homeFeatured.lowTime);
if (homeFullWindow?.sunsetLocal && !homeText.includes(`Sunset: ${homeFullWindow.sunsetLocal}.`)) fail("home: existing sunset value missing or incorrect");

// Known Cabrillo closures must remain chart data without becoming visit recommendations.
const cabrillo = JSON.parse(fs.readFileSync(path.join(DATA, "stations", "san-diego-ca.json"), "utf8"));
const cabStation = stations.find((s) => s.slug === "san-diego-ca");
for (const month of PUBLISHED_MONTHS) {
  const html = stripComments(fs.readFileSync(path.join(OUT,"beaches","ca","san-diego-ca",month,"index.html"),"utf8"));
  const answer = html.match(/<div class="answer-box">([\s\S]*?)<\/div>/)?.[1] ?? "";
  for (const w of cabrillo.windows.filter((w) => w.date.startsWith(month) && accessClosure(cabStation.slug,w.date))) {
    const label = accessClosure(cabStation.slug,w.date);
    if (!html.includes(label) || !html.includes(`dateTime="${w.date}"`) && !html.includes(`datetime="${w.date}"`)) fail(`Cabrillo ${w.date}: missing closed chart row/label`);
    const pretty = new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}).format(new Date(w.date+"T12:00:00Z"));
    if (answer.includes(`<strong>${pretty}`)) fail(`Cabrillo ${w.date}: closed date promoted as month's best`);
  }
}
const cabIcs = fs.readFileSync(path.join(OUT,"ics","san-diego-ca.ics"),"utf8");
for (const w of cabrillo.windows.filter((w) => accessClosure(cabStation.slug,w.date))) {
  if (cabIcs.includes(`UID:san-diego-ca-${w.date.replaceAll("-","")}-`)) fail(`Cabrillo ${w.date}: closed date in visit calendar`);
}

// ---------- verdict ----------

if (failures.length) {
  console.error(`verify-output: ${failures.length} FAILURE(S)`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(
  `verify-output: OK — ${stations.length} stations × ${PUBLISHED_MONTHS.length} months, ${locs.length} sitemap URLs verified`
);
