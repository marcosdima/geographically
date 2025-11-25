import type { Topology } from 'topojson-specification';
import type { CountryCollection, WorldData, CountryFeature, ISO_2, Continent } from '@types';
import { feature } from 'topojson-client';
import world from 'world-atlas/countries-110m.json';
import worldDataRaw from '../../assets/data/countries.json';

const worldData: WorldData = worldDataRaw;
const worldTopo = world as unknown as Topology;

const worldGeo = feature(
  worldTopo,
  worldTopo.objects.countries,
) as CountryCollection;

worldGeo.features = worldGeo.features.map((f: CountryFeature) => ({
  ...f,
  properties: worldData[String(f.id)] || {},
}));

export const getCountries = (targets: ISO_2[] = []) => {
  return worldGeo.features
    .filter((f: CountryFeature) =>
      targets.length === 0 || targets.includes(f.properties.iso2 as ISO_2),
    );
};

export const getCountry = (code: ISO_2) => (
  worldGeo.features.find((f) => (f.properties.iso2 as ISO_2) === code)
);

export const getContinentCountries = (continent: Continent) => {
  return worldGeo.features.filter(
    (f) => f.properties.continent === continent,
  );
};
