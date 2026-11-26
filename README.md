# WWII Movie Map Explorer

Checkpoint 2 implemented; awaiting review. The agreed specification is in PLAN.md and the latest handoff is in PROGRESS.md.

## Map budget: $0

Use Geoapify Free only. Do not add paid services or upgrade the project. Geoapify states that Free needs no credit card, never incurs charges, and does not automatically become paid; requests over its shared 3,000-credit daily quota may return HTTP 429. Keep attribution visible. See https://www.geoapify.com/get-started-with-maps-api/.

In https://myprojects.geoapify.com/, sign up or sign in, create a project named WWII Movie Map Explorer, and confirm its plan is Free. Copy its automatically created API key from the API keys section into `.env.local`. Do not enter payment details or select an upgrade.

## Local preview

Requires Node.js 22.12+ (or a supported newer LTS).

```sh
npm ci
cp -n .env.example .env.local
```

Create a browser API key in your Geoapify project (https://myprojects.geoapify.com/), then edit `.env.local`:

```dotenv
VITE_GEOAPIFY_API_KEY=your_browser_key_here
```

Configure the key's origin/referrer restrictions to permit `http://127.0.0.1:5173` for development and `http://127.0.0.1:4173` for production preview (also permit localhost equivalents if you use them). The browser key is public in the client bundle; `.env.local` is ignored by Git. Restart Vite after changing it. Never use a private server credential here.

```sh
npm run dev
```

Open the URL Vite prints (normally http://127.0.0.1:5173). Without a key the shell runs with setup instructions, but no tiles are requested.

```sh
npm run build
npm run preview
```

The build includes strict TypeScript checks. Production preview normally uses http://127.0.0.1:4173. Environment values are embedded at build time; rebuild after changes.

## Checkpoint review

- Desktop: selected Schindler’s List, six location summaries, numbered points/count clusters, Fit locations, and a single set of linked credits.
- Mobile below 768px: labeled selector above a tall map, expandable story-location list below; scroll the page outside the map. Mobile behavior is not yet verified.
- At maximum zoom, the map should remain approximately Poland-and-neighbors scale. Zoom out should provide broader context. Resize and rotate the viewport.
- Initial framing includes all six European settings. Large pale-blue circles explicitly label counts as “N locations”; small dark circles match sidebar numbers.
- Check invalid key/offline behavior and keyboard focus. Hover/click place details, cluster-member popups and additional movies are deferred.

Provider configuration and provisional zoom policy live in `src/lib/map-config.ts`. The ceiling is viewport-aware (approximately 1,000 km across the smaller dimension at 52° N, capped at zoom 6); the floor is 1.5. These are visual scale references, not pan boundaries, and require review with live tiles. Basemap uses Geoapify osm-bright vector style with always-expanded attribution. See https://apidocs.geoapify.com/docs/maps/.
