import { loadSightings } from "@/lib/sightings";

export default function Home() {
  const sightings = loadSightings();

  return (
    <main>
      <h1>Hello, Next!</h1>

      <section>
        <h2>Countries:</h2>
        <ul>
          {new Set(sightings.map((s) => s.country)).values().map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>States:</h2>
        <ul>
          {new Set(sightings.map((s) => s.state)).values().map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
