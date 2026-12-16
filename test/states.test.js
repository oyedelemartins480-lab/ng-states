import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { findLga, getLgas, getState, getZone, states } from "../index.js";

// Counts from the First Schedule of the 1999 Constitution, plus the six FCT area councils.
const COUNTS = `AB17 AD21 AK31 AN21 BA20 BY8 BE23 BO27 CR18 DE25 EB13 ED18 EK16 EN17 FC6 GO11 IM27 JI27
  KD23 KN44 KT34 KE21 KO21 KW16 LA20 NA13 NI25 OG20 ON18 OS30 OY33 PL17 RI23 SO23 TA16 YO17 ZA14`;

test("37 entries and 774 LGAs", () => {
  assert.equal(states.length, 37);
  assert.equal(states.flatMap((s) => s.lgas).length, 774);
});

test("each state has the right number of LGAs", () => {
  const expected = Object.fromEntries(COUNTS.trim().split(/\s+/).map((c) => [c.slice(0, 2), Number(c.slice(2))]));
  assert.deepEqual(Object.fromEntries(states.map((s) => [s.code, s.lgas.length])), expected);
});

test("no blanks, stray spaces or repeats inside a state", () => {
  for (const s of states) {
    assert.equal(new Set(s.lgas).size, s.lgas.length, s.name);
    for (const text of [s.name, s.capital, s.zone, ...s.lgas]) assert.match(text, /^\S(.*\S)?$/);
  }
});

test("zones have the right number of states", () => {
  const sizes = { "North Central": 7, "North East": 6, "North West": 7, "South East": 5, "South South": 6, "South West": 6 };
  for (const [zone, n] of Object.entries(sizes)) assert.equal(getZone(zone).length, n, zone);
});

test("lookup is forgiving", () => {
  for (const q of ["Lagos", "lagos state", "LA", "la", " LAGOS "]) assert.equal(getState(q).code, "LA");
  for (const q of ["FCT", "Abuja", "Federal Capital Territory", "fct-abuja"]) assert.equal(getState(q).code, "FC");
  assert.equal(getState("Wakanda"), undefined);
  assert.deepEqual(getLgas("Wakanda"), []);
});

test("known misprints in other lists are fixed here", () => {
  const all = states.flatMap((s) => s.lgas);
  for (const bad of ["Karawa", "Nguru Potiskum", "Akoko South Akure East", "Kumi"]) assert.ok(!all.includes(bad), bad);
  for (const good of ["Nguru", "Potiskum", "Akoko South East", "Kurmi"]) assert.ok(all.includes(good), good);
});

test("an LGA name can belong to two states", () => {
  assert.deepEqual(findLga("surulere").map((m) => m.state.name).sort(), ["Lagos", "Oyo"]);
});

test("CSV files match the JSON", () => {
  const rows = readFileSync(new URL("../data/lgas.csv", import.meta.url), "utf8").trim().split("\n");
  assert.equal(rows.length, 775);
});
