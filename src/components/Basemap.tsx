// @refresh reset
// MapLibre owns imperative layer state; remount it on development edits.
import { useEffect, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import { Map, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { attribution, basemapStyle, MIN_ZOOM, REGIONAL_CENTER, regionalMaxZoom } from '@/lib/map-config'
import { locationsGeoJSON, selectedMovie } from '@/data/catalog'

const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY?.trim()
maplibregl.setWorkerUrl(workerUrl)

function frameLocations(map: maplibregl.Map, animate = false) {
  const bounds = new maplibregl.LngLatBounds()
  selectedMovie.places.forEach(place => bounds.extend([place.longitude, place.latitude]))
  map.fitBounds(bounds, {
    padding: { top: 76, right: 48, bottom: 100, left: 48 },
    maxZoom: map.getMaxZoom(),
    duration: animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 600 : 0,
  })
}

export function Basemap() {
  const container = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const [status, setStatus] = useState(apiKey ? 'Loading basemap…' : 'A map key is needed')
  const [ready, setReady] = useState(false)
  const [clusterCheck, setClusterCheck] = useState('Waiting for map rendering…')
  const inspectClusters = import.meta.env.DEV && new URLSearchParams(window.location.search).has('inspectClusters')
  useEffect(() => {
    if (!container.current || !apiKey) return
    const element = container.current
    let map: maplibregl.Map
    let loaded = false
    try {
      const maxZoom = regionalMaxZoom(element.clientWidth, element.clientHeight)
      map = new maplibregl.Map({ container: element, style: basemapStyle(apiKey), center: REGIONAL_CENTER, zoom: maxZoom - 0.2, minZoom: MIN_ZOOM, maxZoom, maxPitch: 0, attributionControl: false, renderWorldCopies: false })
    } catch {
      setStatus('The map could not start. Check that WebGL is enabled in your browser.')
      return
    }
    mapRef.current = map
    map.dragRotate.disable()
    map.touchZoomRotate.disableRotation()
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    // One fixed credit block replaces automatic source credits to prevent duplicates.
    const timeout = window.setTimeout(() => setStatus('The basemap is taking longer than expected. Check your connection and Geoapify key.'), 15000)
    map.on('load', () => {
      window.clearTimeout(timeout)
      map.addSource('movie-locations', { type: 'geojson', data: locationsGeoJSON, cluster: true, clusterRadius: 45, clusterMaxZoom: 6 })
      map.addLayer({ id: 'location-clusters', type: 'circle', source: 'movie-locations', filter: ['has', 'point_count'], paint: { 'circle-color': '#dbeafe', 'circle-radius': 34, 'circle-stroke-width': 2, 'circle-stroke-color': '#1e40af' } })
      map.addLayer({ id: 'location-pins', type: 'circle', source: 'movie-locations', filter: ['!', ['has', 'point_count']], paint: { 'circle-color': '#0f172a', 'circle-radius': 13, 'circle-stroke-width': 2, 'circle-stroke-color': '#ffffff' } })
      map.addLayer({ id: 'location-numbers', type: 'symbol', source: 'movie-locations', filter: ['!', ['has', 'point_count']], layout: { 'text-field': ['to-string', ['get', 'number']], 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-allow-overlap': true, 'text-ignore-placement': true }, paint: { 'text-color': '#ffffff' } })
      map.addLayer({ id: 'cluster-labels', type: 'symbol', source: 'movie-locations', filter: ['has', 'point_count'], layout: { 'text-field': ['concat', ['to-string', ['get', 'point_count']], '\nlocations'], 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-allow-overlap': true, 'text-ignore-placement': true }, paint: { 'text-color': '#1e3a8a' } })
      loaded = true
      map.resize()
      frameLocations(map)
      setReady(true)
      setStatus('')
    })
    map.on('error', () => { window.clearTimeout(timeout); setStatus('Some map resources could not load. Check your connection or Geoapify access; story locations remain available in the list.') })
    // Opt-in inspection of actual rendered features, not just source configuration.
    if (inspectClusters) map.on('idle', () => {
      if (!map.getLayer('cluster-labels')) return
      const clusters = map.queryRenderedFeatures({ layers: ['location-clusters'] })
      const pins = map.queryRenderedFeatures({ layers: ['location-pins'] })
      const labels = map.queryRenderedFeatures({ layers: ['cluster-labels'] })
      setClusterCheck(JSON.stringify({
        zoom: Number(map.getZoom().toFixed(2)),
        clusterFill: map.getPaintProperty('location-clusters', 'circle-color'),
        clusterLabel: map.getLayoutProperty('cluster-labels', 'text-field'),
        visibleClusters: clusters.map(f => ({ count: f.properties.point_count, coordinates: f.geometry })),
        visibleClusterLabels: labels.map(f => f.properties.point_count),
        visiblePins: pins.map(f => ({ number: f.properties.number, name: f.properties.name })),
      }, null, 2))
    })
    const observer = new ResizeObserver(() => {
      map.resize()
      map.setMaxZoom(regionalMaxZoom(element.clientWidth, element.clientHeight))
      if (loaded) frameLocations(map)
    })
    observer.observe(element)
    return () => { window.clearTimeout(timeout); observer.disconnect(); map.remove(); mapRef.current = null }
  }, [])
  return <section className="map-panel" aria-label="Map of Schindler’s List story locations">
    <div ref={container} className="map-container" />
    <div className="absolute left-4 top-4 z-10"><Button variant="outline" size="sm" disabled={!ready} onClick={() => mapRef.current && frameLocations(mapRef.current, true)}><RotateCcw size={15} aria-hidden="true"/>Fit locations</Button></div>
    {status && <div className="map-status" role="status"><Map className="mx-auto mb-3 text-slate-500" size={28} aria-hidden="true"/><h2 className="font-semibold">{status}</h2>{!apiKey && <p className="mt-2 text-sm leading-6 text-muted-foreground">Set <code>VITE_GEOAPIFY_API_KEY</code> in <code>.env.local</code>, then restart the development server.</p>}</div>}
    <div className="fallback-attribution z-10" aria-label="Map credits" dangerouslySetInnerHTML={{__html: attribution}} />
    {inspectClusters && <details className="absolute left-3 top-16 z-20 max-h-[65%] max-w-[calc(100%-24px)] overflow-auto rounded border bg-white p-3 text-xs"><summary>Live cluster check</summary><pre className="whitespace-pre-wrap">{clusterCheck}</pre></details>}
  </section>
}
