<p align="center"><img src="assets/banner.svg" alt="ng-states" width="100%"></p>

[![CI](https://github.com/oyedelemartins480-lab/ng-states/actions/workflows/ci.yml/badge.svg)](https://github.com/oyedelemartins480-lab/ng-states/actions/workflows/ci.yml) ![JSON](https://img.shields.io/badge/JSON-fbbf24?style=flat&labelColor=0e131b) ![CSV](https://img.shields.io/badge/CSV-fbbf24?style=flat&labelColor=0e131b) ![JavaScript ESM](https://img.shields.io/badge/JavaScript%20ESM-fbbf24?style=flat&labelColor=0e131b) [![MIT](https://img.shields.io/badge/licence-MIT-8b98a9?style=flat)](LICENSE)

Every Nigerian signup form needs a state dropdown and an LGA dropdown, and everyone copies the list from a different blog post with a different mistake in it. This is one list, with tests that count it.

```js
import { getLgas, getState, findLga } from "ng-states";

getState("lagos state")   // { code: "LA", name: "Lagos", capital: "Ikeja", zone: "South West", lgas: [...] }
getLgas("LA").length      // 20
findLga("Surulere")       // two matches: Lagos and Oyo
```

## Get the data

Not using JavaScript? Take the files. They are the point of the project.

| File | Contents |
| --- | --- |
| [`data/states.json`](data/states.json) | Everything, nested by state |
| [`data/states.csv`](data/states.csv) | One row per state, with its LGA count |
| [`data/lgas.csv`](data/lgas.csv) | One row per LGA, 774 of them |

```console
$ head -4 data/states.csv
code,name,capital,zone,lga_count
AB,Abia,Umuahia,South East,17
AD,Adamawa,Yola,North East,21
AK,Akwa Ibom,Uyo,South South,31

$ head -4 data/lgas.csv
state_code,state,lga
AB,Abia,Aba North
AB,Abia,Aba South
AB,Abia,Arochukwu
```

With npm:

```bash
npm install github:oyedelemartins480-lab/ng-states
```

## Two linked dropdowns

```js
import { states, getLgas } from "ng-states";

stateSelect.append(...states.map((s) => new Option(s.name, s.code)));

stateSelect.addEventListener("change", () => {
  lgaSelect.replaceChildren(...getLgas(stateSelect.value).map((name) => new Option(name)));
});
```

## Functions

| Call | Returns |
| --- | --- |
| `states` | All 37, sorted by name |
| `getState("LA")` | By code, name, "Lagos State", or aliases such as "Abuja" and "FCT" |
| `getLgas("Oyo")` | LGA names, or `[]` if the state is unknown |
| `getZone("South West")` | States in a geopolitical zone |
| `findLga("Surulere")` | Every match, with its state |

## Why `findLga` returns a list

There is a Surulere in Lagos and another in Oyo. If you store only the LGA name, you can't tell them apart later. **Always save the state code next to the LGA.**

## How it is checked

The tests compare the number of LGAs in each state with the constitution's schedule, check the total is 774 (768 LGAs and the FCT's 6 area councils), and look for duplicates and stray spaces. State codes are ISO 3166-2.

A count can't catch a misspelling, though. Some LGAs have more than one accepted spelling, so if you spot one that's wrong, please open an issue with a source.

## Credits

LGA names started from [nigeria-lga-data](https://www.npmjs.com/package/nigeria-lga-data) (MIT) and were compared against a second package, [nigeria-state-lga-data](https://www.npmjs.com/package/nigeria-state-lga-data). Both repeated some old misprints, so those are corrected here: "Nguru Potiskum" is two LGAs, "Karawa" isn't one, and "Akoko South Akure East" should be Akoko South East. Egbado North and South use their current name, Yewa. Local Council Development Areas (LCDAs) are not included, because they are created by states and are not in the constitution.

## Licence

MIT. See [LICENSE](LICENSE).

---

Built by [Martins Oyedele](https://wmars.live) in Lagos, Nigeria.
