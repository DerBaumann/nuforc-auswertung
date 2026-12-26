import { readFileSync } from "fs";
import { todo } from "..";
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

// export type Sighting = {
//   shape: string;
//   encounterDuration: number;
//   excerpt: string;
//   latitude: number;
//   longitude: number;
//   sighted: Date;
//   documented: Date;
// };

export type Sightings = Record<
  string,
  Record<string, Record<string, Sighting>>
>;

// export type Sightings = {
//   country: {
//     state: {
//       city: Sighting[];
//     }[];
//   }[];
// };

const loadCsv = (path: string): string[][] =>
  readFileSync(path)
    .toString()
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split(","));

export function loadSightings(): Sighting[] {
  const filePath = path.join(process.cwd(), "data", "ufo_sightings.csv");
  const data = loadCsv(filePath);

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

  // for (const row of rawSightings) {
  // }

  return rawSightings;
  // todo();
}
