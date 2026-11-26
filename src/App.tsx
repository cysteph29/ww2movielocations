import { Film, ChevronDown } from 'lucide-react'
import { Basemap } from '@/components/Basemap'
import { LocationList } from '@/components/LocationList'
export default function App() {
  return <main className="app-shell">
    <aside className="sidebar">
      <header className="border-b border-border p-6"><div className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground"><Film size={18} aria-hidden="true"/>WWII CINEMA</div><h1 className="text-xl font-semibold tracking-tight">Movie Map Explorer</h1><p className="mt-2 text-sm text-muted-foreground">Explore the geography of the stories.</p></header>
      <div className="desktop-content flex-1 p-6"><h2 className="mb-3 text-sm font-medium">Movies</h2><div aria-current="true" className="rounded-md border border-slate-300 bg-slate-100 p-4"><div className="flex items-start justify-between gap-3"><h3 className="font-semibold">Schindler’s List</h3><span className="rounded bg-white px-2 py-1 text-xs text-slate-600">Selected</span></div><p className="mt-1 text-sm text-muted-foreground">1993</p></div><section className="mt-8"><h2 className="mb-3 font-medium">Story locations</h2><LocationList/></section></div>
      <div className="mobile-selector px-5 py-4"><label htmlFor="movie" className="mb-2 block text-sm font-medium">Selected movie</label><div className="relative"><select id="movie" defaultValue="schindlers-list" className="h-11 w-full appearance-none rounded-md border border-border bg-background px-3 pr-10 text-base"><option value="schindlers-list">Schindler’s List (1993)</option></select><ChevronDown size={16} className="pointer-events-none absolute right-3 top-3.5" aria-hidden="true"/></div></div>
      <footer className="desktop-content border-t border-border p-6 text-sm leading-6 text-muted-foreground">Contemporary geography provides context for historical stories.</footer>
    </aside>
    <div className="map-area"><header className="map-heading"><div><h2 className="font-semibold">Schindler’s List <span className="ml-1 font-normal text-muted-foreground">1993</span></h2><p className="mt-1 text-sm text-muted-foreground">6 European story locations</p></div></header><Basemap/></div>
    <section className="mobile-locations border-t border-border bg-background px-5 py-4"><details><summary className="cursor-pointer py-2 font-medium">Story locations</summary><div className="pb-4 pt-2"><LocationList/></div></details><p className="mt-4 text-sm leading-6 text-muted-foreground">Contemporary geography provides context for historical stories.</p></section>
  </main>
}
