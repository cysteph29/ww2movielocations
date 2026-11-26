import { selectedMovie } from '@/data/catalog'
export function LocationList() {
  return <ol className="space-y-5" aria-label="Schindler’s List story locations">{selectedMovie.places.map((place, index) => <li key={place.id} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs text-white" aria-hidden="true">{index + 1}</span><div><h3 className="text-sm font-semibold">{place.name}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{place.summary}</p></div></li>)}</ol>
}
