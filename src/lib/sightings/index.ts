import { readFileSync } from "fs";
import path from "path";
import { todo } from "..";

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

const loadCsv = (path: string): string[][] =>
  readFileSync(path)
    .toString()
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split(","));

export function loadSightings(): Sightings {
  const filePath = path.join(process.cwd(), "data", "ufo_sightings.csv");
  const data = loadCsv(filePath);

  // eslint-disable-next-line prefer-const
  let rawSightings: Sighting[] = [];
  for (const row of data.slice(1)) {
    rawSightings.push({
      country: row[2],
      state: row[1],
      city: row[0],
      shape: row[3],
      encounterDuration: parseInt(row[4]),
      excerpt: row[5],
      latitude: parseFloat(row[6]),
      longitude: parseFloat(row[7]),
      sighted: new Date(
        parseInt(row[8]),
        parseInt(row[9]) - 1,
        parseInt(row[10]),
        parseInt(row[11]),
        parseInt(row[12]),
      ),
      documented: new Date(
        parseInt(row[13]),
        parseInt(row[14]),
        parseInt(row[15]),
      ),
    });
  }

  // eslint-disable-next-line prefer-const
  let sightings: Sightings = new Map();

  for (const row of rawSightings) {
    sightings
      .getOrInsert(row.country, new Map())
      .getOrInsert(row.state, new Map())
      .getOrInsert(row.city, [])
      .push(row);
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