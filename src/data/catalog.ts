import schindlersList from './schindlers-list.json'
import type { FeatureCollection, Point } from 'geojson'
export const movies = [schindlersList]
export const selectedMovie = movies[0]
export const locationsGeoJSON: FeatureCollection<Point> = {
  type: 'FeatureCollection',
  features: selectedMovie.places.map((place, index) => ({
    type: 'Feature', id: place.id,
    geometry: { type: 'Point', coordinates: [place.longitude, place.latitude] },
    properties: { id: place.id, name: place.name, number: index + 1 },
  })),
}
