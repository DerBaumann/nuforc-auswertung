import { loadSightings } from "@/lib/sightings";
import Image from "next/image";

export default function Home() {
  const sightings = loadSightings();

  return (
    <main>
      <h1>Hello, Next!</h1>
    </main>
  );
}
