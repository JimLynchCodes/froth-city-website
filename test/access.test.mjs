import assert from "node:assert/strict";
import test from "node:test";
import { accessText, canRead, isMember } from "../src/access-policy.mjs";
import { freeDateISO } from "../src/access-dates.mjs";

test("one calendar month matches the published notes", () => {
  assert.equal(freeDateISO("2026-11-22"), "2026-12-22");
  assert.equal(freeDateISO("2026-11-21"), "2026-12-21");
  assert.equal(freeDateISO("2026-10-12"), "2026-11-12");
  assert.equal(freeDateISO("2026-01-31"), "2026-03-03");
});

test("subscribers can read before the free date and readers cannot", () => {
  assert.equal(canRead("2026-11-22", "reader", "2026-11-22"), false);
  assert.equal(canRead("2026-11-22", null, "2026-11-22"), false);
  assert.equal(canRead("2026-11-22", "subscriber", "2026-11-22"), true);
  assert.equal(canRead("2026-11-22", "premium", "2026-11-22"), true);
  assert.equal(canRead("2026-10-12", "reader", "2026-11-22"), true);
  assert.equal(isMember("reader"), false);
  assert.equal(accessText("2026-11-22", "subscriber", "2026-11-22"), "Included with your subscription");
  assert.equal(accessText("2026-10-12", "reader", "2026-11-22"), "Available");
});
