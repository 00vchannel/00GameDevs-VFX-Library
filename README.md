<p align="center">
  <strong>English</strong> · <a href="./README.zh-TW.md">繁體中文</a> · <a href="./README.zh-CN.md">简体中文</a> · <a href="./README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://00gamedevs.com/en/">
    <img src="./assets/hero-montage.gif" alt="00GameDevs 100+ procedural 3D VFX for Three.js — live animated montage" width="100%">
  </a>
</p>

# 00GameDevs Three.js VFX

**100+ procedural 3D visual effects for Three.js.** Zero textures, zero GLB models, zero runtime dependencies — every effect is a standalone MIT JavaScript module with GPU load ratings.

> **[Explore all 100 effects live on 00gamedevs.com →](https://00gamedevs.com/en/)**

[Quick Start](#quick-start) · [What's Inside](#whats-inside) · [Full Catalog](./docs/CATALOG.md) · [Integration Guide](./docs/INTEGRATION.md) · [React Three Fiber](./examples/react-three-fiber/EffectDemo.jsx) · [GPU Load Ratings](#gpu-load-ratings) · [License](./LICENSE)

---

## Quick Start

### Option 1 — Copy one effect into your project (CLI)

Drop a single self-contained `.js` module + TypeScript `.d.ts` types straight into your codebase (zero dependencies, Node 22+):

```bash
npx 00gamedevs-vfx add fireball --dir ./src/vfx
npx 00gamedevs-vfx list --load low
npx 00gamedevs-vfx search lightning
npx 00gamedevs-vfx info black-hole
```

### Option 2 — Install the full deduplicated package

All 100 effects share a deduplicated core (~6 MB total instead of 40+ MB of duplicated bundles) and tree-shake cleanly in Vite, Rollup, Webpack, and esbuild.

```bash
# Directly from GitHub (works immediately, no account required)
npm i github:00vchannel/00GameDevs-VFX-Library

# Or from npm (once published)
npm i 00gamedevs-vfx
```

### Drop into any Three.js scene

```js
import * as THREE from 'three';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

const fx = createBlackHole({ size: 1.2, speed: 1.0 });
scene.add(fx.group);

// Inside your existing animation loop:
fx.update(deltaSeconds);
renderer.render(scene, camera);

// When done:
if (fx.finished) {
  scene.remove(fx.group);
  fx.dispose();
}
```

<details>
<summary><strong>React Three Fiber example</strong></summary>

```jsx
import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

export function BlackHoleEffect({ size = 1.2, speed = 1.0 }) {
  const fx = useMemo(() => createBlackHole({ size, speed }), []);
  useEffect(() => () => fx.dispose(), [fx]);
  useFrame((_, delta) => fx.update(Math.min(delta, 0.05)));
  return <primitive object={fx.group} />;
}
```

</details>

---

## What's Inside

Currently ships **100 procedural 3D VFX** across **10 categories** (and growing continuously). Every link opens the live interactive preview:

| Category | Count | Highlights |
|---|---|---|
| **Projectiles** | 10 | [Blazing Fireball](https://00gamedevs.com/en/effects/fireball/), [Golden-Bladed Lightning Arrow](https://00gamedevs.com/en/effects/electric-magic-arrow-strike/), [Flame Magic Bolt](https://00gamedevs.com/en/effects/flame-magic-bolt/), [Plasma Dart](https://00gamedevs.com/en/effects/plasma-bolt/) |
| **Beams** | 11 | [Dark Annihilation Beam](https://00gamedevs.com/en/effects/dark-annihilation-beam/), [Threadwoven Beam](https://00gamedevs.com/en/effects/continuous-beam/), [Ringpulse Ray](https://00gamedevs.com/en/effects/pulse-beam/), [Charged Light Cannon](https://00gamedevs.com/en/effects/charged-beam/) |
| **Area Effects** | 45 | [Precision Sword Rain](https://00gamedevs.com/en/effects/precision-sword-rain/), [Golden Chain Rain](https://00gamedevs.com/en/effects/golden-chain-rain/), [Darkchain Sigil Rupture](https://00gamedevs.com/en/effects/darkchain-detonation/), [Rift-Shattering Slashes](https://00gamedevs.com/en/effects/dimensional-rend/) |
| **Explosions** | 17 | [Stellar Explosion Magic](https://00gamedevs.com/en/effects/stellar-explosion/), [Fireworks Bloom](https://00gamedevs.com/en/effects/fireworks-bloom/), [Billowing Airburst](https://00gamedevs.com/en/effects/billowing-airburst/), [White-Hot Fireburst](https://00gamedevs.com/en/effects/fire-explosion/) |
| **Vortices** | 4 | [Leaf-Swept Vortex](https://00gamedevs.com/en/effects/wind-vortex/), [Sand-Swept Vortex](https://00gamedevs.com/en/effects/dust-devil/), [Flame-Swept Vortex](https://00gamedevs.com/en/effects/fire-vortex/), [Runic Ring Vortex](https://00gamedevs.com/en/effects/energy-vortex/) |
| **Smoke** | 5 | [Interactive Ground Fog](https://00gamedevs.com/en/effects/interactive-ground-fog/), [Billowing Smoke Column](https://00gamedevs.com/en/effects/smoke-column/), [Ground-Hugging Mist](https://00gamedevs.com/en/effects/ground-fog/), [Rising Steam Jet](https://00gamedevs.com/en/effects/steam-jet/) |
| **Shields** | 4 | [Aegis Weave](https://00gamedevs.com/en/effects/aegis-weave/), [Crystal Ice Shield](https://00gamedevs.com/en/effects/ice-shield-study/), [Prismatic Crystal Block](https://00gamedevs.com/en/effects/prism-parry/), [Prismatic Crystal Bulwark](https://00gamedevs.com/en/effects/prism-guard/) |
| **Portals** | 1 | [Gate of Astral Tracery](https://00gamedevs.com/en/effects/astral-gate/) |
| **Environment** | 1 | [Windswept Meadow](https://00gamedevs.com/en/effects/painterly-grass/) |
| **Screen Effects** | 2 | [Impact Frame](https://00gamedevs.com/en/effects/impact-frame/), [Impact Frame 2](https://00gamedevs.com/en/effects/impact-frame-2/) |

👉 **[Browse the complete 100-effect table with load ratings & CLI commands → docs/CATALOG.md](./docs/CATALOG.md)**

---

## Advanced Capabilities

<p align="center">
  <img src="./assets/showcase-strip.gif" alt="Featured Three.js VFX showcase strip — lensing, slashes, beams, and screen impact frames" width="100%">
</p>

- **Zero external asset pipeline** — no PNG textures, no Blender exports, no external CDN fetches. Everything is synthesized procedurally in JS/GLSL.
- **Live parameterized controls** — tune color palettes, scale, speed, detail, density, quantity, and spread live via `fx.setOptions(...)`.
- **Clean lifecycle contracts** — `update(dt)`, `hit()`, `stop()`, `reset()`, `seek(seconds)`, and `dispose()`. Your game keeps ownership of loops, damage, collisions, and camera shake.
- **Special gameplay integrations** — weapon-bound trails (`attachWeapon`), terrain-reactive ground fog (`setTerrain`), and comic post-process impact frames (`EffectComposer` Pass).
- **TypeScript declarations included** — every effect ships with matching `.d.ts` types.

---

## GPU Load Ratings

Every effect ships with transparent GPU cost guidance (see [docs/CATALOG.md](./docs/CATALOG.md) for per-effect rating status — `29` formal 3-run RTX 3090 1080p P95 benchmarks, `61` quick-measured, `9` estimated/assigned, and `1` unassessed):

- **Lightweight** (`58` effects) — ideal for rapid projectiles, repeated hits, and multi-unit casts
- **Standard** (`39` effects) — balanced cost for everyday combat skills and explosions
- **Higher load** (`2` effects) — centerpiece ultimates and layered optical distortions; place one first and profile on your target device

See [docs/INTEGRATION.md](./docs/INTEGRATION.md) for full integration hooks (including effects that use `fx.render(renderer, scene, camera)`).

---

## Live Customizer & Ecosystem

- **Interactive Browser Gallery**: preview, scrub timelines, tweak colors & sliders, and copy single-file modules at **[00gamedevs.com/en/](https://00gamedevs.com/en/)**.
- **More Free Assets** *(separate from this VFX repo)*: browse stylized [3D objects](https://00gamedevs.com/en/objects/) and [shaders](https://00gamedevs.com/en/shaders/) on the same site.
- **Request an Effect**: open an [Effect Request](https://github.com/00vchannel/00GameDevs-VFX-Library/issues/new?template=effect-request.yml) issue!

---

## License

All code and procedural effects in this repository are released under the **[MIT License](./LICENSE)** — free for personal and commercial games, modification, and redistribution. Attribution is optional and warmly appreciated.

See [NOTICE.md](./NOTICE.md) for third-party dependency notices (Three.js MIT) and scope (website UI, branding, and promotional media on `00gamedevs.com` are not part of this repository).

<p align="center">
  <sub>
    Built by <a href="https://x.com/00GameDevs">@00GameDevs</a> · <a href="https://www.threads.com/@00vchannel">Threads</a> · <a href="https://00gamedevs.com/en/">00gamedevs.com</a> · <a href="https://00gamedevs.com/llms.txt">Public spec index</a>
  </sub>
</p>
