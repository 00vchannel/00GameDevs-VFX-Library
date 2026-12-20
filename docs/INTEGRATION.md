# Three.js Integration Guide

All effects in `00gamedevs-vfx` target **Three.js 0.187.0** (`peerDependencies: { "three": ">=0.186.0" }`) and **WebGL2**. Every module is pure JavaScript with zero runtime dependencies and zero external textures or GLB models.

## Choose Your Install Method

### 1. Copy single effects straight into your project (CLI)

```bash
# Copy one effect (creates effect-fireball.js, .d.ts, and metadata)
npx 00gamedevs-vfx add fireball --dir ./src/vfx

# Browse or search offline
npx 00gamedevs-vfx list --load low
npx 00gamedevs-vfx search lightning
npx 00gamedevs-vfx info black-hole
```

### 2. Install as a deduplicated package

```bash
# From npm (once published)
npm i 00gamedevs-vfx

# Or directly from GitHub (no npm account required)
npm i github:00vchannel/00GameDevs-VFX-Library
```

## Standard Scene Effects

```js
import * as THREE from 'three';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

const fx = createBlackHole({ size: 1.2, speed: 1.0 });
fx.group.position.set(0, 2, 0);
scene.add(fx.group);

function animate(dt) {
  fx.update(dt);
  renderer.render(scene, camera);
  if (fx.finished) {
    scene.remove(fx.group);
    fx.dispose();
  }
}
```

## Special Integration Contracts

Some effects require a specific hook — run `npx 00gamedevs-vfx info <id>` or check [CATALOG.md](./CATALOG.md):

| Contract | How to wire | Examples |
| --- | --- | --- |
| **Standard** (`scene-object`) | `scene.add(fx.group)`, call `fx.update(dt)`, then `renderer.render(scene, camera)`. | `black-hole`, `dimensional-rend`, `darkchain-detonation`, `precision-sword-rain` |
| **Selective Glow / Render Hook** (`fx.render*`) | `scene.add(fx.group)`, call `fx.update(dt)` for all instances, then call **`fx.render(renderer, scene, camera)` once per scene in place of `renderer.render`**. | `fireball`, `rainbow-flame`, `rainbow-black-hole`, `thunderstorm`, `fire-god-sword`, `verdant-restoration`, `ice-lance-study` |
| **Weapon Trail** (`attachWeapon`) | Call `fx.attachWeapon(weaponMesh, { base, tip })` in weapon-local coordinates; update weapon world matrices before `fx.update(dt)`. | `weapon-smear`, `spatial-smear`, `azure-sweep`, `spatial-sweep` |
| **Ground Fog** (`prepare`) | Call `fx.prepare(renderer)` once during loading (optional `fx.setTerrain(heightAt)`), then `fx.update(dt)` + `fx.render(renderer, scene, camera)`. | `interactive-ground-fog` |
| **Post-process** (`EffectComposer`) | Insert `createImpactFramePass()` before `OutputPass`; call `impact.update(dt)` and `impact.trigger({ x, y })` on hit (bottom-left UV `0..1`). Requires `three/addons/postprocessing/Pass.js`. | `impact-frame` |

## React Three Fiber

See [`examples/react-three-fiber/EffectDemo.jsx`](../examples/react-three-fiber/EffectDemo.jsx) for a complete lifecycle-safe wrapper using `useMemo`, `useFrame`, and cleanup `dispose()`.

## Lifecycle & Ownership Rules

- **Your game owns gameplay**: damage, collisions, hit-stop, camera shake, cooldowns, and physics stay in your project.
- **One loop**: call `fx.update(deltaSeconds)` inside your existing animation loop. Effects never spawn a hidden `requestAnimationFrame` loop.
- **Space conventions**: `setDirection()` and `setEndpoints()` use parent-local space; `hit(worldPos, worldNormal)` uses world space.
- **Reuse & cleanup**: call `fx.reset()` to replay without reallocating GPU buffers; call `fx.dispose()` when removing the effect permanently.
- **Color space**: previews are authored in `SRGBColorSpace` with `NoToneMapping`. Different tone mapping or post-processing pipelines may shift glow brightness.

## GPU Load Ratings

Effects carry transparent GPU cost guidance (newest releases are formally benchmarked on a desktop **RTX 3090** at **1080p** across three independent valid runs, averaging the peak-phase P95 frame-time delta; earlier entries are clearly labeled `quick-measured`, `estimated`, `assigned`, or `unassessed` in [CATALOG.md](./CATALOG.md)):

- **Lightweight**: minimal overhead, ideal for repeated projectiles or crowd casts.
- **Standard**: balanced cost for general skills, impacts, and combat loops.
- **Higher load**: showcase ultimates or layered optical effects; place one first and profile on your target hardware.

Full interactive previews and live parameter tuning: [https://00gamedevs.com/en/](https://00gamedevs.com/en/) · Repository: [https://github.com/00vchannel/00GameDevs-VFX-Library](https://github.com/00vchannel/00GameDevs-VFX-Library)
