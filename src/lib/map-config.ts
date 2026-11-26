// Viewport-aware ceiling: roughly Poland and its neighboring regions (~1,000 km
// across the shorter dimension at 52° N). This is a provisional visual scale,
// not a geographic boundary; panning remains unrestricted.
export const MIN_ZOOM = 1.5
export const REGIONAL_CENTER: [number, number] = [19.1, 52.0]
export function regionalMaxZoom(width: number, height: number) {
  const metresPerPixel = 1_000_000 / Math.max(1, Math.min(width, height))
  return Math.max(MIN_ZOOM, Math.min(6, Math.log2(78271.51696 * Math.cos(52 * Math.PI / 180) / metresPerPixel)))
}
export const attribution = 'Powered by <a href="https://www.geoapify.com/" target="_blank" rel="noopener noreferrer">Geoapify</a> | <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a> | <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer">© OpenMapTiles</a>'
export function basemapStyle(key: string) { return `https://maps.geoapify.com/v1/styles/osm-bright/style.json?apiKey=${encodeURIComponent(key)}` }
