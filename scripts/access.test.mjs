import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { accessClosure, visitWindows } from "../src/lib/access.mjs";
import { buildIcs } from "./pipeline/visit-exports.mjs";
import { liveWindows, liveNow, synthesis } from "../src/lib/format.ts";
const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const data = JSON.parse(read("public/data-json/stations/san-diego-ca.json"));
const slug = data.station.slug;
const closed = ["2026-11-26", "2026-12-25"];
const open = ["2026-11-25", "2026-11-27", "2026-12-24", "2026-12-26"];

test("NPS closures use the station-local Thanksgiving/Christmas date, not other holidays or stations", () => {
  for (const date of closed) assert.match(accessClosure(slug, date), /closed.*no public access/);
  for (const date of [...open, "2026-11-11", "2026-01-01"]) assert.equal(accessClosure(slug, date), null);
  assert.match(accessClosure(slug, "2027-11-25"), /Thanksgiving/);
  assert.equal(accessClosure(slug, "2027-11-26"), null);
  for (const date of closed) assert.equal(accessClosure("la-jolla-ca", date), null);
});

test("real holiday tide heights/scores remain intact; both nearby open days remain selectable", () => {
  const before = JSON.stringify(data);
  const eligible = visitWindows(slug, data.windows);
  for (const date of closed) {
    assert.ok(data.windows.some((w) => w.date === date), `predictions retained: ${date}`);
    assert.ok(!eligible.some((w) => w.date === date));
  }
  for (const date of open) {
    const w = data.windows.find((w) => w.date === date);
    assert.ok(w, date); assert.ok(eligible.includes(w), date);
  }
  assert.equal(JSON.stringify(data), before);
});

for (const holiday of closed) {
  test(`actual Trip Picker excludes ${holiday}, retaining the open day before and after`, () => {
    const picker = read("src/app/tools/trip-picker/picker.tsx");
    const selection = picker.slice(picker.indexOf("  let ranked:"), picker.indexOf("  useEffect("))
      .replace("let ranked: TideWindow[]", "let ranked");
    const d = new Date(holiday + "T12:00:00Z");
    const from = new Date(+d - 86400000).toISOString().slice(0,10);
    const to = new Date(+d + 86400000).toISOString().slice(0,10);
    // The picker drops windows with lowTime <= generatedAt; pin the stamp to
    // the trip's eve so the assertion holds after the holiday itself passes.
    const pinned = { ...data, generatedAt: Date.parse(from + "T00:00:00Z") - 86400000 };
    const result = vm.runInNewContext(`(() => { ${selection}; return ranked; })()`, { data: pinned, from, to, visitWindows });
    assert.ok(result.length); assert.ok(!result.some((w) => w.date === holiday));
    assert.ok(result.some((w) => w.date === from)); assert.ok(result.some((w) => w.date === to));
    const single = vm.runInNewContext(`(() => { ${selection}; return ranked; })()`, { data: pinned, from: holiday, to: holiday, visitWindows });
    assert.equal(single.length, 0);
  });
  test(`actual Finder excludes ${holiday} at all depth filters`, () => {
    const source = read("src/app/tools/tide-window-finder/finder.tsx");
    const selection = source.slice(source.indexOf("  const results = data"), source.indexOf("  const bestScore"));
    const now = Date.parse(holiday + "T00:00:00Z") - 2 * 86400000;
    for (const depth of ["any", "minus", "deep"]) {
      const results = vm.runInNewContext(`(() => { ${selection}; return results; })()`, { data, now, depth, liveWindows, visitWindows });
      assert.ok(!results.some((w) => w.date === holiday));
    }
  });
}

test("Finder synthesis cannot promote a holiday even if all candidate windows are closed", () => {
  const windows = data.windows.filter((w) => closed.includes(w.date));
  assert.match(synthesis({ ...data, windows }, 90, data.generatedAt), /No visit-eligible lows/);
});

test("calendar feed drops both closed dates and preserves nearby eligible open days", () => {
  const ics = buildIcs(data.station, data.windows, data.generatedAt);
  for (const date of closed) assert.ok(!ics.includes(`san-diego-ca-${date.replaceAll("-", "")}-`));
  for (const date of open) {
    const good = data.windows.filter((w) => w.date === date && w.score >= 60 && w.windowEnd >= data.generatedAt);
    for (const w of good) assert.ok(ics.includes(`san-diego-ca-${w.date.replaceAll("-", "")}-`));
  }
});

test("calendar preserves a real after-dark interval while separating daylight and access limits", () => {
  const w = data.windows.find((w) => w.date === "2026-12-24" && w.score >= 60);
  assert.ok(w && w.windowEnd > w.sunset);
  const ics = buildIcs(data.station, [w], w.windowStart - 1);
  const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  assert.ok(ics.includes(`DTSTART:${stamp(w.windowStart)}`));
  assert.ok(ics.includes(`DTEND:${stamp(w.windowEnd)}`));
  assert.ok(ics.includes(`Daylight overlap: ${w.daylightMin} minutes.`));
  assert.ok(ics.includes(`Sunset: ${w.sunsetLocal}.`));
  assert.match(ics, /not daylight or access hours/);
  assert.doesNotMatch(ics, /arrive by|walkable/i);
});

test("ordinary builds regenerate every calendar from committed predictions without network access", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "tide-committed-calendars-"));
  try {
    for (const dir of ["scripts/pipeline", "src/lib", "public/data-json/stations", "public/ics", "public/embed-badge"]) {
      fs.mkdirSync(path.join(temp, dir), { recursive: true });
    }
    for (const name of ["run.mjs", "visit-exports.mjs", "stations.mjs", "holidays.mjs", "tide-math.mjs", "species.mjs"]) {
      fs.writeFileSync(path.join(temp, "scripts/pipeline", name), read(`scripts/pipeline/${name}`));
    }
    for (const name of ["access.mjs", "published-months.json"]) fs.writeFileSync(path.join(temp, "src/lib", name), read(`src/lib/${name}`));
    fs.symlinkSync(path.resolve(import.meta.dirname, "../node_modules"), path.join(temp, "node_modules"), "dir");
    const indexText = read("public/data-json/index.json"), index = JSON.parse(indexText);
    fs.writeFileSync(path.join(temp, "public/data-json/index.json"), indexText);
    const originals = new Map();
    for (const { slug } of index.stations) {
      const text = read(`public/data-json/stations/${slug}.json`);
      originals.set(slug, text);
      fs.writeFileSync(path.join(temp, `public/data-json/stations/${slug}.json`), text);
      fs.writeFileSync(path.join(temp, `public/ics/${slug}.ics`), "old template");
    }
    const guard = path.join(temp, "no-network.cjs");
    fs.writeFileSync(guard, 'globalThis.fetch = () => { throw Error("Ordinary builds must use committed predictions"); };');
    const run = spawnSync(process.execPath, ["--require", guard, "scripts/pipeline/run.mjs"], {
      cwd: temp, encoding: "utf8", env: { ...process.env, PIPELINE_REFRESH: "", NODE_OPTIONS: "" },
    });
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.match(run.stdout, /using committed data-json/);
    assert.equal(fs.readFileSync(path.join(temp, "public/data-json/index.json"), "utf8"), indexText);
    for (const [slug, text] of originals) {
      const station = JSON.parse(text);
      assert.equal(fs.readFileSync(path.join(temp, `public/data-json/stations/${slug}.json`), "utf8"), text);
      assert.equal(fs.readFileSync(path.join(temp, `public/ics/${slug}.ics`), "utf8"), buildIcs(station.station, station.windows, station.generatedAt), slug);
    }
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

for (const date of closed) {
  test(`actual newsletter dry-run excludes closed ${date} and still renders an open alternative`, () => {
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), "cabrillo-newsletter-"));
    try {
      for (const dir of ["scripts/newsletter", "src/lib", "public/data-json/stations"]) fs.mkdirSync(path.join(temp, dir), { recursive: true });
      for (const name of ["scripts/newsletter/send-weekly.mjs", "scripts/newsletter/lib.mjs", "scripts/newsletter/presentation.mjs", "src/lib/access.mjs"]) fs.writeFileSync(path.join(temp,name), read(name));
      const w = data.windows.find((w) => w.date === date);
      const next = new Date(Date.parse(date + "T12:00:00Z") + 86400000).toISOString().slice(0,10);
      const fixture = { ...data, species: [], windows: [{ ...w, date, score: 99, band: "Exceptional", night: false }, { ...w, date: next, weekday: "Open", score: 80, band: "Great", night: false }] };
      fs.writeFileSync(path.join(temp, "public/data-json/index.json"), JSON.stringify({ stations: [data.station] }));
      fs.writeFileSync(path.join(temp, `public/data-json/stations/${slug}.json`), JSON.stringify(fixture));
      fs.writeFileSync(path.join(temp, "no-network.cjs"), 'globalThis.fetch = () => { throw Error("Network forbidden in newsletter test"); };');
      const run = spawnSync(process.execPath,["--require",path.join(temp,"no-network.cjs"),"scripts/newsletter/send-weekly.mjs","--dry-run",`--start=${date}`],{ cwd:temp,encoding:"utf8",env:{...process.env,NODE_OPTIONS:""} });
      assert.equal(run.status,0,run.stdout+run.stderr);
      const txt = fs.readFileSync(path.join(temp,`docs-internal/newsletter-drafts/${date}-minus-tide-alert.txt`),"utf8");
      assert.doesNotMatch(txt, /score 99/i); assert.match(txt, /score 80/i);
    } finally { fs.rmSync(temp,{recursive:true,force:true}); }
  });
}

test("actual golden-hour suggestions exclude both closed dates", () => {
  const source = read("src/app/tools/golden-hour/golden.tsx");
  const selection = source.slice(source.indexOf("  const results = data"), source.indexOf("  return ("));
  const results = vm.runInNewContext(`(() => { ${selection}; return results; })()`, { data, clock:data.generatedAt, liveNow, visitWindows });
  assert.ok(results.length);
  for (const date of closed) assert.ok(!results.some((w) => w.date === date));
});
