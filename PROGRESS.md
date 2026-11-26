# Progress

Updated 2026-11-26. PLAN.md is the agreed specification, narrowed by the user's incremental checkpoints. Strict $0 maps budget: Geoapify Free only; no paid services or origin restriction changes.

## Verified checkpoint 1

- User confirmed visible geography and working pan, zoom and reset.
- Root causes fixed: MapLibre 6 worker needs Vite's explicit ?worker&url + setWorkerUrl configuration; unlayered MapLibre CSS overrode Tailwind positioning, fixed with explicit .map-container dimensions.
- Untested mobile layout, pinch/scroll, orientation changes and mobile attribution remain UNVERIFIED.
- Temporary error/layout diagnostics have now been removed.

## Checkpoint 2 — desktop appearance approved; paused

- User approved checkpoint 2’s desktop appearance and visibly confirmed the updated cluster styling. Cluster styling issue CLOSED on 2026-11-26.
- Work is paused at the user's request. No further code changes or checkpoint 3 work authorized in this turn.

- Six researched geographic story settings in src/data/schindlers-list.json, with stable IDs, named coordinates and one-sentence summaries; build-time catalog in src/data/catalog.ts.
- Includes Kraków city setting, Podgórze ghetto, enamelware factory, Płaszów, Auschwitz-Birkenau, and Brünnlitz/Brněnec factory.
- EDITORIAL.md documents sources, coordinate precision, grouping of nearby scenes and story-setting versus filming-location distinctions. Early screenplay evidence is corroborated with film accounts; not every draft scene is treated as part of the released film.
- Numbered dark point circles and larger pale-blue clusters labeled “N locations” (no explanatory legend); radius 45px, clustering through zoom 6 to retain dense Kraków groups within the regional ceiling.
- Automatic all-location framing on map load/resize; Fit locations control respects reduced motion and the existing zoom limits.
- Scope refined: six European story settings only; initial framing and Fit locations derive bounds from these six points with existing padding and regional limits.
- Desktop and expandable mobile lists display all entries even when map points cluster or the basemap fails.
- One explicit linked Geoapify / OpenStreetMap / OpenMapTiles credit block replaces automatic source attribution, removing duplication.
- Baseline styling retained. No hover/click details or cluster-member popups added.

## Checks and limitations

- Cluster appearance is visually verified by the user. React Refresh reset and opt-in `?inspectClusters=1` inspection remain in code; no code cleanup was performed during this documentation-only pause.

- Strict TypeScript + production build passed after checkpoint 2 changes.
- Data check (rerun after Europe-only refinement): six unique location IDs, finite in-range coordinates and nonempty summaries; Auschwitz-Birkenau present.
- Local preview at http://127.0.0.1:5173/ returned HTTP 200 and remains running.
- Build retains the nonblocking MapLibre bundle-size warning.
- Previous browser-control attempts failed with missing codex app-server. Desktop appearance approval comes from the user's review, not automated browser inspection.
- Untested checkpoint 2 interactions remain pending: Fit locations after manual navigation, resize/reframing, reduced-motion behavior, keyboard focus and basemap-failure fallback. Desktop appearance approval does not establish these checks passed; checkpoint 1 pan/zoom/reset verification remains recorded above.
- Mobile behavior remains UNVERIFIED. Check all-location fit on narrow screens, credit wrapping, scrolling and regional zoom ceiling.
- Source review supports the six grouped settings; editorial review may refine granularity within Kraków without substituting filming sites.

## Next checkpoint

Checkpoint 3 is next: hover/click place details, keyboard-accessible location actions and cluster-member popups. Do not start until the user explicitly resumes and authorizes it. Keep outstanding mobile and interaction checks pending; do not add other films yet.
