import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { speciesLabel, windowDetails } from "./presentation.mjs";

const root = path.resolve(import.meta.dirname, "../..");
function sandbox(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tide-newsletter-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, "scripts/newsletter"), { recursive: true });
  fs.mkdirSync(path.join(dir, "src/lib"), { recursive: true });
  for (const f of ["send-weekly.mjs", "presentation.mjs", "lib.mjs"])
    fs.copyFileSync(path.join(import.meta.dirname, f), path.join(dir, "scripts/newsletter", f));
  fs.copyFileSync(path.join(root, "src/lib/access.mjs"), path.join(dir, "src/lib/access.mjs"));
  fs.writeFileSync(path.join(dir, "no-network.mjs"), `
    import fs from 'node:fs';
    globalThis.fetch = () => { throw new Error('NETWORK ATTEMPT'); };
    const original = fs.readFileSync;
    fs.readFileSync = function(file, ...args) {
      if (/api-key|service-account/.test(String(file))) throw new Error('CREDENTIAL ATTEMPT');
      return original.call(this, file, ...args);
    };
  `);
  return dir;
}
const run = (dir, ...args) => spawnSync(process.execPath,
  ["--import", path.join(dir, "no-network.mjs"), path.join(dir, "scripts/newsletter/send-weekly.mjs"), ...args],
  { cwd: dir, encoding: "utf8", timeout: 15000 });

test("accuracy hold blocks send, including owner-reviewed, before data, credentials or network", t => {
  const dir = sandbox(t); // Deliberately no data or credential files.
  for (const args of [["--send"], ["--send", "--owner-reviewed"]]) {
    const r = run(dir, ...args);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /NEWSLETTER ACCURACY HOLD/);
    assert.doesNotMatch(r.stderr, /NETWORK ATTEMPT|CREDENTIAL ATTEMPT|ENOENT/);
  }
});

test("HTML and plain previews retain qualifying bounds, daylight floor and Christmas exclusion", t => {
  const dir = sandbox(t);
  fs.mkdirSync(path.join(dir, "public/data-json/stations"), { recursive: true });
  const base = { date: "2026-12-24", weekday: "Thu", night: false, score: 84, band: "Great", lowHeight: -1.88,
    lowTime: 1000, sunrise: 0, sunset: 900, sunsetLocal: "4:48 PM", lowTimeLocal: "5:00 PM",
    windowStartLocal: "1:05 PM", windowEndLocal: "6:50 PM", daylightMin: 223 };
  const metadata = [
    { slug: "san-diego-ca", stateSlug: "ca", region: "socal", name: "San Diego (Cabrillo)", officialName: "San Diego" },
    { slug: "la-jolla-ca", stateSlug: "ca", region: "socal", name: "La Jolla", officialName: "La Jolla" },
  ];
  fs.writeFileSync(path.join(dir, "public/data-json/index.json"), JSON.stringify({ stations: metadata }));
  fs.writeFileSync(path.join(dir, "public/data-json/stations/san-diego-ca.json"), JSON.stringify({ windows: [base,
    { ...base, date: "2026-12-25", weekday: "Fri", score: 99 },
    { ...base, date: "2026-12-26", weekday: "Sat", score: 73, daylightMin: 120 },
  ] }));
  fs.writeFileSync(path.join(dir, "public/data-json/stations/la-jolla-ca.json"), JSON.stringify({ windows: [
    { ...base, date: "2026-12-25", weekday: "Fri", score: 90, band: "Exceptional", daylightMin: 30 },
    { ...base, date: "2026-12-27", weekday: "Sun", score: 100, daylightMin: 29, night: true },
  ], species: [{ commonName: null, scientificName: "Samla telja", count: 3 }] }));
  const r = run(dir, "--dry-run", "--start=2026-12-24");
  assert.equal(r.status, 0, r.stderr);
  const index = JSON.parse(fs.readFileSync(path.join(dir, "public/data-json/index.json")));
  let selected = 0;
  const outputs = ["html", "txt"].map(ext => fs.readFileSync(path.join(dir, `docs-internal/newsletter-drafts/2026-12-24-minus-tide-alert.${ext}`), "utf8"));
  for (const meta of index.stations) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, `public/data-json/stations/${meta.slug}.json`)));
    // Independently apply daylight floor and Christmas closure, without renderer helpers.
    const expected = data.windows.filter(w => w.date >= "2026-12-24" && w.date <= "2026-12-30"
      && w.daylightMin >= 30 && w.score >= 60 && !(meta.slug === "san-diego-ca" && w.date === "2026-12-25"));
    selected += expected.length;
    for (const w of expected) for (const output of outputs) {
      assert.ok(output.includes(`Predicted tide interval ${w.windowStartLocal}-${w.windowEndLocal}`));
      assert.ok(output.includes(`Daylight overlap ${w.daylightMin} min`));
      assert.ok(output.includes(`Sunset ${w.sunsetLocal}`));
      assert.ok(output.includes(`Score ${w.score}/100 (${w.band})`));
    }
  }
  assert.equal(selected, 3);
  assert.match(r.stdout, new RegExp(`Windows:     ${selected} Good-or-better`));
  for (const output of outputs) {
    assert.doesNotMatch(output, /Arrive by|walkable \d|Daylight windows for|\bnull\b|\bundefined\b/);
    assert.match(output, /low after sunset/);
    assert.doesNotMatch(output, /Score (99|100)\/100/);
    assert.match(output, /Samla telja/);
    assert.match(output, /closure at 4:30 PM/);
    assert.match(output, /nps.gov\/cabr\/planyourvisit\/hours.htm/);
    assert.match(output, /weather.gov\/safety\/ripcurrent-forecasts/);
  }
});

test("quiet-week fallback keeps bounds, daylight, sunset and official access in both outputs", t => {
  const dir = sandbox(t);
  fs.mkdirSync(path.join(dir, "public/data-json/stations"), { recursive: true });
  const meta = { slug: "san-diego-ca", stateSlug: "ca", region: "socal", name: "Cabrillo", officialName: "San Diego" };
  const w = { date: "2026-12-24", weekday: "Thu", night: false, score: 55, band: "Fair", lowHeight: -0.5,
    lowTime: 1000, sunrise: 0, sunset: 900, sunsetLocal: "4:48 PM", lowTimeLocal: "5:00 PM",
    windowStartLocal: "3:00 PM", windowEndLocal: "7:00 PM", daylightMin: 108 };
  fs.writeFileSync(path.join(dir, "public/data-json/index.json"), JSON.stringify({ stations: [meta] }));
  fs.writeFileSync(path.join(dir, "public/data-json/stations/san-diego-ca.json"), JSON.stringify({ windows: [w] }));
  const r = run(dir, "--dry-run", "--start=2026-12-24");
  assert.equal(r.status, 0, r.stderr);
  for (const ext of ["html", "txt"]) {
    const output = fs.readFileSync(path.join(dir, `docs-internal/newsletter-drafts/2026-12-24-minus-tide-alert.${ext}`), "utf8");
    assert.match(output, /quiet week/);
    assert.match(output, /Predicted tide interval 3:00 PM-7:00 PM/);
    assert.match(output, /Daylight overlap 108 min/);
    assert.match(output, /Sunset 4:48 PM; low after sunset/);
    assert.match(output, /closure at 4:30 PM/);
    assert.doesNotMatch(output, /least-bad|Arrive by|walkable \d/i);
  }
});

test("missing species names and solar data never become null labels", () => {
  assert.equal(speciesLabel({ commonName: null, scientificName: "Anthopleura sola" }), "Anthopleura sola");
  assert.equal(speciesLabel({ commonName: " ", scientificName: null }), "Unidentified taxon");
  assert.match(windowDetails({ windowStartLocal: "1 PM", windowEndLocal: "3 PM", daylightMin: 0, sunset: null }), /Sunset unavailable/);
});

test("issue headings and subjects distinguish both years across New Year", t => {
  const dir = sandbox(t);
  fs.mkdirSync(path.join(dir, "public/data-json/stations"), { recursive: true });
  fs.writeFileSync(path.join(dir, "public/data-json/index.json"), JSON.stringify({ stations: [] }));
  for (const [start, range, subjectRange] of [
    ["2026-12-24", "Dec 24 - Dec 30, 2026", "Dec 24-Dec 30"],
    ["2026-12-31", "Dec 31, 2026 - Jan 6, 2027", "Dec 31, 2026 - Jan 6, 2027"],
    ["2027-01-01", "Jan 1 - Jan 7, 2027", "Jan 1-Jan 7"],
  ]) {
    const r = run(dir, "--dry-run", `--start=${start}`);
    assert.equal(r.status, 0, r.stderr);
    assert.ok(r.stdout.includes(`Issue range: ${range}`));
    for (const ext of ["html", "txt"]) {
      const output = fs.readFileSync(path.join(dir, `docs-internal/newsletter-drafts/${start}-minus-tide-alert.${ext}`), "utf8");
      assert.ok(output.includes(`Tide intervals for ${range}`), `${start} ${ext} heading`);
      assert.ok(output.includes(`Minus Tide Alert, ${subjectRange}:`), `${start} ${ext} subject`);
    }
  }
});
