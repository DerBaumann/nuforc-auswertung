import { readFileSync } from "fs";
import path from "path";

export type Sighting = {
  country: string;
  state: string;
  city: string;
  shape: string;
  encounterDuration: number;
  excerpt: string;
  latitude: number;
  longitude: number;
  sighted: Date;
  documented: Date;
};

// Map<country, Map<state, Map<city, Sighting>>>
export type Sightings = Map<string, Map<string, Map<string, Sighting[]>>>;

const parseCsvLine = (line: string): string[] => {
  const fields: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];

    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      fields.push(field.trim());
      field = "";
    } else {
      field += character;
    }
  }

  fields.push(field.trim());
  return fields;
};

const loadCsv = (filePath: string): string[][] =>
  readFileSync(filePath, "utf8")
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/)
    .map(parseCsvLine);

const parseNumber = (value: string): number => {
  const parsed = Number.parseFloat(value);
  return Number.isNaN(parsed) ? 0 : parsed;
};

const parseInteger = (value: string): number => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
};

const parseDate = (
  yearValue: string,
  monthValue: string,
  dayValue: string,
  hourValue = "0",
  minuteValue = "0",
): Date =>
  new Date(
    parseInteger(yearValue),
    parseInteger(monthValue) - 1,
    parseInteger(dayValue),
    parseInteger(hourValue),
    parseInteger(minuteValue),
  );

export function loadSightings(): Sightings {
  const filePath = path.join(process.cwd(), "data", "ufo_sightings.csv");
  const data = loadCsv(filePath);

  // eslint-disable-next-line prefer-const
  let rawSightings: Sighting[] = [];
  for (const row of data.slice(1)) {
    if (row.length < 16) continue;

    rawSightings.push({
      country: row[2],
      state: row[1],
      city: row[0],
      shape: row[3],
      encounterDuration: parseNumber(row[4]),
      excerpt: row[5],
      latitude: parseNumber(row[6]),
      longitude: parseNumber(row[7]),
      sighted: parseDate(row[8], row[9], row[10], row[11], row[12]),
      documented: parseDate(row[13], row[14], row[15]),
    });
  }

  // eslint-disable-next-line prefer-const
  let sightings: Sightings = new Map();

  for (const row of rawSightings) {
    let countries = sightings.get(row.country);
    if (!countries) {
      countries = new Map();
      sightings.set(row.country, countries);
    }

    let states = countries.get(row.state);
    if (!states) {
      states = new Map();
      countries.set(row.state, states);
    }

    let citySightings = states.get(row.city);
    if (!citySightings) {
      citySightings = [];
      states.set(row.city, citySightings);
    }

    citySightings.push(row);
  }

  return sightings;
}

export function totalSightings(sightings: Sightings): number {
  let total = 0;
  for (const country of sightings.values()) {
    for (const state of country.values()) {
      for (const city of state.values()) {
        total += city.length;
      }
    }
  }
  return total;
}

export function topCountries(
  sightings: Sightings,
): { country: string; count: number }[] {
  const countryCounts: { country: string; count: number }[] = [];

  for (const [countryName, states] of sightings) {
    let count = 0;
    for (const cities of states.values()) {
      for (const citySightings of cities.values()) {
        count += citySightings.length;
      }
    }
    countryCounts.push({ country: countryName, count });
  }

  return countryCounts.sort(
    (a, b) => b.count - a.count || a.country.localeCompare(b.country),
  );
}

export function topStates(
  sightings: Sightings,
): { country: string; state: string; count: number }[] {
  const stateCounts: { country: string; state: string; count: number }[] = [];

  for (const [countryName, states] of sightings) {
    for (const [stateName, cities] of states) {
      let count = 0;
      for (const citySightings of cities.values()) {
        count += citySightings.length;
      }
      stateCounts.push({ country: countryName, state: stateName, count });
    }
  }

  return stateCounts.sort(
    (a, b) =>
      b.count - a.count ||
      a.country.localeCompare(b.country) ||
      a.state.localeCompare(b.state),
  );
}

export function topCities(
  sightings: Sightings,
): { country: string; state: string; city: string; count: number }[] {
  const cityCounts: {
    country: string;
    state: string;
    city: string;
    count: number;
  }[] = [];

  for (const [countryName, states] of sightings) {
    for (const [stateName, cities] of states) {
      for (const [cityName, citySightings] of cities) {
        cityCounts.push({
          country: countryName,
          state: stateName,
          city: cityName,
          count: citySightings.length,
        });
      }
    }
  }

  return cityCounts.sort(
    (a, b) =>
      b.count - a.count ||
      a.country.localeCompare(b.country) ||
      a.state.localeCompare(b.state) ||
      a.city.localeCompare(b.city),
  );
}

export function longestSightings(sightings: Sightings): Sighting[] {
  return allSightings(sightings).sort(
    (a, b) => b.encounterDuration - a.encounterDuration,
  );
}

export function shortestSightings(sightings: Sightings): Sighting[] {
  return allSightings(sightings).sort(
    (a, b) => a.encounterDuration - b.encounterDuration,
  );
}

export function newestSightings(sightings: Sightings): Sighting[] {
  return allSightings(sightings).sort(
    (a, b) => b.sighted.getTime() - a.sighted.getTime(),
  );
}

export function oldestSightings(sightings: Sightings): Sighting[] {
  return allSightings(sightings).sort(
    (a, b) => a.sighted.getTime() - b.sighted.getTime(),
  );
}

export function newestDocumentedSightings(
  sightings: Sightings,
): Sighting[] {
  return allSightings(sightings).sort(
    (a, b) => b.documented.getTime() - a.documented.getTime(),
  );
}

export function oldestDocumentedSightings(
  sightings: Sightings,
): Sighting[] {
  return allSightings(sightings).sort(
    (a, b) => a.documented.getTime() - b.documented.getTime(),
  );
}

function allSightings(sightings: Sightings): Sighting[] {
  const allSightings: Sighting[] = [];

  for (const states of sightings.values()) {
    for (const cities of states.values()) {
      for (const citySightings of cities.values()) {
        allSightings.push(...citySightings);
      }
    }
  }

  return allSightings;
}