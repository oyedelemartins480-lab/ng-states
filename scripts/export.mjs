// Rebuild the CSV files from data/states.json.
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../data/", import.meta.url);
const states = JSON.parse(readFileSync(new URL("states.json", root), "utf8"));
const csv = (rows) => rows.map((r) => r.map((c) => (/[",\n]/.test(c) ? `"${String(c).replaceAll('"', '""')}"` : c)).join(",")).join("\n") + "\n";

writeFileSync(new URL("states.csv", root), csv([
  ["code", "name", "capital", "zone", "lga_count"],
  ...states.map((s) => [s.code, s.name, s.capital, s.zone, s.lgas.length]),
]));
writeFileSync(new URL("lgas.csv", root), csv([
  ["state_code", "state", "lga"],
  ...states.flatMap((s) => s.lgas.map((l) => [s.code, s.name, l])),
]));
