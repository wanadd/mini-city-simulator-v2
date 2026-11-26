# Mini City Simulator v2 — Северная бухта

Independent browser city builder, Russian UI, 20×20 procedural low-poly diorama. No backend, accounts, paid services or client secrets. A city link is a self-contained validated URL snapshot; recipients play independently.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run build
npm run test:e2e
```

The Playwright suite uses installed Google Chrome. The static build is in `dist/`; Vite uses a relative base so it can be hosted under a subpath. A public deployment can be served from GitHub Pages using the `gh-pages` branch.

## Architecture

- `src/engine.ts`: deterministic economy, connected road components, power capacity and allocation, building/undo, local and URL persistence validation.
- `src/scene.tsx`: Three.js procedural geometry batches, lighting, shadows, cars, orbit/pan/zoom, ray-based picking, infrastructure overlays.
- `src/main.tsx` and `src/style.css`: Russian responsive interface, stats, alerts, time controls, local saves and sharing.

## Verification

21/21 unit tests and 5/5 Chrome E2E tests passed locally on macOS ARM64. Measured demo scene: 59 FPS at 1440×900, 60 FPS at 390×844 viewport, 94 draw calls (both on desktop hardware, not a physical phone). Browser tests include a real canvas click, drag safety, emulated touch construction, save/load and independent share links. Screenshots are in `screenshots/`.

Limitations: rendering requires WebGL; mobile hardware performance and worldwide network reachability are not guaranteed. Simulation is an intentionally compact deterministic model, not a real-world urban-planning model.
