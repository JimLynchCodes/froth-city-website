import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { buildSeed } from "../scripts/generate-seed.mjs";

const reports = JSON.parse(readFileSync(new URL("../src/data/reports.json", import.meta.url)));

test("seed.sql is generated from the static catalog", () => {
  const seed = readFileSync(new URL("../supabase/seed.sql", import.meta.url), "utf8");
  assert.equal(seed, buildSeed());
  assert.equal(seed.includes("weekly_5_5"), false);
});

test("every report page cites the catalog date and pdf", () => {
  for (const report of reports) {
    const html = readFileSync(new URL(`../reports/${report.slug}/index.html`, import.meta.url), "utf8");
    assert.match(html, new RegExp(`datetime="${report.published}"`));
    assert.match(html, new RegExp(`data-pdf="/downloads/${report.pdfPath}"`));
    assert.equal(readdirSync(new URL("../private/downloads/", import.meta.url)).includes(report.pdfPath), true);
  }
});

test("the weekly list is gone from the site copy", () => {
  const pages = [
    "../index.html",
    "../services/index.html",
    "../pricing/index.html",
    "../faq/index.html",
    "../login/index.html",
    "../README.md",
  ];
  for (const file of pages) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.equal(/weekly 5\/5|weekly-5-5|weekly_5_5/i.test(text), false, file);
    assert.equal(/monthly 1-on-1|monthly one-hour|Monthly 1-hour/i.test(text), false, file);
  }
});

test("new account copy has no em dash", () => {
  const files = [
    "../login/index.html",
    "../account/index.html",
    "../services/index.html",
    "../pricing/index.html",
    "../faq/index.html",
    "../README.md",
    "../src/pages.js",
    "../supabase/migrations/20261122150000_accounts.sql",
    "../supabase/migrations/20261227010000_drop_weekly.sql",
  ];
  for (const file of files) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.equal(text.includes("\u2014") || text.includes("\u2013"), false, file);
  }
});
