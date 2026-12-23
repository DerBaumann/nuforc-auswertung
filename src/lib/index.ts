type Sighting = {
  shape: string;
  encounterDuration: number;
  excerpt: string;
  latitude: number;
  longitude: number;
  sighted: Date;
  documented: Date;
};

type Sightings = {
  country: {
    state: {
      city: Sighting[];
    }[];
  }[];
};
