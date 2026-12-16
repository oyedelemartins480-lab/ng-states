import states from "./data/states.json" with { type: "json" };

export { states };

/** Lowercase, no accents, no punctuation, no "state" on the end. */
const key = (text) => String(text).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/\bstate\b/g, "").replace(/[^a-z]/g, "");

const ALIASES = { fct: "FC", abuja: "FC", fctabuja: "FC", abujafct: "FC", nassarawa: "NA" };

const byKey = new Map();
for (const s of states) {
  byKey.set(key(s.name), s);
  byKey.set(s.code.toLowerCase(), s);
}
for (const [alias, code] of Object.entries(ALIASES)) byKey.set(alias, byKey.get(code.toLowerCase()));

/** Find a state by name, code or common alias. Returns undefined if unknown. */
export const getState = (nameOrCode) => byKey.get(key(nameOrCode));

/** LGA names for a state, or an empty array. Safe to feed straight to a dropdown. */
export const getLgas = (nameOrCode) => getState(nameOrCode)?.lgas ?? [];

export const getZone = (zone) => states.filter((s) => key(s.zone) === key(zone));

const lgaIndex = new Map();
for (const state of states) {
  for (const lga of state.lgas) {
    const k = key(lga);
    if (!lgaIndex.has(k)) lgaIndex.set(k, []);
    lgaIndex.get(k).push({ lga, state });
  }
}

/** Every match for an LGA name. It is a list because some names exist in two states. */
export const findLga = (name) => lgaIndex.get(key(name)) ?? [];
