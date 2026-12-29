import { Button } from "@/components/ui/button";
import {
  longestSightings,
  loadSightings,
  oldestDocumentedSightings,
  oldestSightings,
  newestDocumentedSightings,
  newestSightings,
  shortestSightings,
  topCountries,
  topCities,
  topStates,
  totalSightings,
} from "@/lib/sightings";

export default function Home() {
  const sightings = loadSightings();

  return (
    <main>
      <header>
        <h1>Nuforc Auswertung</h1>
        <Button>Test</Button>
      </header>

      <section id="total">
        <h2>Total Sightings: {totalSightings(sightings)}</h2>
      </section>

      <section id="top-countries">
        <h2>Top 10 Countries ({sightings.size} Countries)</h2>
        <ul>
          {topCountries(sightings).slice(0, 10).map(({ country, count }) => (
            <li key={country}>
              {country}: {count}
            </li>
          ))}
        </ul>
      </section>

      <section id="top-states">
        <h2>Top 10 States ({topStates(sightings).length} States)</h2>
        <ul>
          {topStates(sightings)
            .slice(0, 10)
            .map(({ country, state, count }) => (
              <li key={`${country}-${state}`}>
                {state}, {country}: {count}
              </li>
            ))}
        </ul>
      </section>

      <section id="top-cities">
        <h2>Top 10 Cities ({topCities(sightings).length} Cities)</h2>
        <ul>
          {topCities(sightings)
            .slice(0, 10)
            .map(({ country, state, city, count }) => (
              <li key={`${country}-${state}-${city}`}>
                {city}, {state}, {country}: {count}
              </li>
            ))}
        </ul>
      </section>

      <section id="longest-sightings">
        <h2>Longest Sightings</h2>

        <ul>
          {longestSightings(sightings)
            .slice(0, 10)
            .map((sighting, index) => (
              <li key={`${sighting.sighted.toISOString()}-${index}`}>
                {sighting.encounterDuration}s: {sighting.city}, {sighting.state},{" "}
                {sighting.country}
              </li>
            ))}
        </ul>
      </section>

      <section id="shortest-sightings">
        <h2>Shortest Sightings</h2>

        <ul>
          {shortestSightings(sightings)
            .slice(0, 10)
            .map((sighting, index) => (
              <li key={`${sighting.sighted.toISOString()}-${index}`}>
                {sighting.encounterDuration}s: {sighting.city}, {sighting.state},{" "}
                {sighting.country}
              </li>
            ))}
        </ul>
      </section>

      <section id="newest-sightings">
        <h2>Newest Sightings</h2>

        <ul>
          {newestSightings(sightings)
            .slice(0, 10)
            .map((sighting, index) => (
              <li key={`${sighting.sighted.toISOString()}-${index}`}>
                {sighting.sighted.toLocaleDateString()}: {sighting.city},{" "}
                {sighting.state}, {sighting.country}
              </li>
            ))}
        </ul>
      </section>

      <section id="oldest-sightings">
        <h2>Oldest Sightings</h2>

        <ul>
          {oldestSightings(sightings)
            .slice(0, 10)
            .map((sighting, index) => (
              <li key={`${sighting.sighted.toISOString()}-${index}`}>
                {sighting.sighted.toLocaleDateString()}: {sighting.city},{" "}
                {sighting.state}, {sighting.country}
              </li>
            ))}
        </ul>
      </section>

      <section id="newest-documented-sightings">
        <h2>Newest documented Sightings</h2>

        <ul>
          {newestDocumentedSightings(sightings)
            .slice(0, 10)
            .map((sighting, index) => (
              <li key={`${sighting.documented.toISOString()}-${index}`}>
                {sighting.documented.toLocaleDateString()}: {sighting.city},{" "}
                {sighting.state}, {sighting.country}
              </li>
            ))}
        </ul>
      </section>

      <section id="oldest-documented-sightings">
        <h2>Oldest documented Sightings</h2>

        <ul>
          {oldestDocumentedSightings(sightings)
            .slice(0, 10)
            .map((sighting, index) => (
              <li key={`${sighting.documented.toISOString()}-${index}`}>
                {sighting.documented.toLocaleDateString()}: {sighting.city},{" "}
                {sighting.state}, {sighting.country}
              </li>
            ))}
        </ul>
      </section>
    </main>
  );
}
