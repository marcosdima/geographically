import type { CountryFeature, CountryDisplay } from '@types';
import { useMemo } from 'react';
import { View, Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import * as d3 from 'd3-geo';
import { getCountries } from '@utils';

export default ({ targets = [] }: { targets?: CountryDisplay[] }) => {
  const { width: realWidth } = Dimensions.get('window');
  const width = realWidth;
  const height = width * 0.9;

  const selectedCountries = useMemo(() => {
    return getCountries(targets.map(({ id }) => id));
  }, [targets]);

  const { path } = useMemo(() => {
    const projection = d3.geoMercator();

    projection.fitSize([width, height], {
      type: 'FeatureCollection',
      features: selectedCountries,
    });

    const path = d3.geoPath().projection(projection);
    return { projection, path };
  }, [width, height, selectedCountries]);

  return (
    <View>
      <Svg width={width} height={height}>
        {
          selectedCountries.map((c: CountryFeature, i: number) => {
            const {
              id = i,
              fill = 'black',
              borderColor = 'white',
              borderWidth = 1,
            } = targets.find((t) => c.properties.iso2 === t.id) ?? {};

            return (
              <Path
                key={id}
                d={path(c) || ''}
                fill={fill}
                stroke={borderColor}
                strokeWidth={borderWidth}
              />
            );
          })
        }
      </Svg>
    </View>
  );
};
