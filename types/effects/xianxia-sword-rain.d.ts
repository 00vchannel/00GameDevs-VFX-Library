// Generated TypeScript declarations for 00GameDevs effect:xianxia-sword-rain
// Source: https://00gamedevs.com/downloads/effects/xianxia-sword-rain.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..3 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..1 | Decorative basalt debris, ballistic sparks, cloud mist, and spirit mote density multiplier (0.25-1.00, default 1.00); all swords and shockwaves stay intact. */
  density?: number;
  /** default: 30 | range: 6..80 | Battlefield sword-rain impact radius in local scene units (5-100, UI slider 6-80, default 30.0). */
  areaRadius?: number;
  /** default: 40 | range: 16..100 | Sky magic array and storm vortex canopy elevation in local scene units (12-120, UI slider 16-100, default 40.0). */
  skyHeight?: number;
  /** default: 220 | range: 40..360 | Total number of 3D flying swords summoned and rained down during the ultimate skill (40-360, default 220). */
  swordCount?: number;
  /** default: 0.72 | range: 0.35..2.2 | Individual sculpted Xianxia sword scale multiplier (0.30-2.20, default 0.72) without resizing the battlefield. */
  swordScale?: number;
  /** default: 1.04 | range: 0.45..1.85 | Overall emissive luminance multiplier across the sky array, swords, shockwaves, and bedrock cracks (0.45-1.85, default 1.04). */
  intensity?: number;
  /** default: 1.25 | range: 0.35..2.5 | Sword-qi comet trail and ground-impact vertical plasma streak length multiplier (0.35-2.50, default 1.25). */
  trailLength?: number;
  /** default: 1.2 | range: 0.35..2.5 | Upward and radial drift multiplier for Act 3 sword-tail dissolution spirit slivers and stardust motes (0.35-2.50, default 1.20). */
  dissolveDrift?: number;
  /** default: 1 | range: 0..2 | Built-in calibrated Level-2 selective linear glow strength (0.00-2.00, default 1.00); 0 disables offscreen glow passes. */
  glowIntensity?: number;
  /** default: "inside-out" | Spatial order in which flying swords summon and impact across the battlefield ("inside-out" expands outward from center; "random" scatters impacts uniformly at random). */
  fallOrder?: "inside-out" | "random";
  /** default: "#f6feff" | White-hot inner core highlight across sky runes, sword fuller spines, lightning cores, and impact flashes. */
  colorCore?: string;
  /** default: "#24b4ff" | Primary celestial qi color driving the sky formation, sword energy, shockwaves, and tectonic fissure glow. */
  colorPrimary?: string;
  /** default: "#82f0ff" | Secondary bright accent color for inner mandala calligraphy, shock crowns, slash arcs, and fissure rims. */
  colorAccent?: string;
  /** default: "#9fbde0" | Forged metallic steel tone on the sculpted 3D sword bevels, crossguard scrollwork, and pommel. */
  colorSteel?: string;
  /** default: "#0d2868" | Deep shadow indigo grounding sword metal contrast, shockwave dust troughs, and deep parallax bedrock chasms. */
  colorDeep?: string;
  /** default: "#0c1528" | Ink-wash storm canopy and mountain cloud-sea body color framing the colossal sky formation. */
  colorCloud?: string;
  /** default: "#b8f8ff" | Luminous color of ballistic impact sparks, sword-tail dissolution burn edges, and rising Act 3 spirit motes. */
  colorSpark?: string;
  /** default: "circle" | Spatial distribution pattern of sword landing coordinates across the battlefield. */
  landingPattern?: "circle" | "ring" | "cluster" | "line";
  /** default: "waves" | Temporal rhythm of sword drops during Act 2. */
  timingMode?: "waves" | "uniform" | "crescendo";
  /** default: 0 | range: 0..80 | Optional inner exclusion radius in local scene units (0-80, default 0). */
  innerRadius?: number;
  /** default: 0 | range: -50..50 | Base ground impact plane Y elevation in local scene units (default 0). */
  groundY?: number;
  /** default: "high" */
  quality?: "high" | "medium" | "low" | "auto";
}

export const defaultOptions: AssetOptions;

export interface AssetInstance {
  readonly group: THREE.Group;
  readonly settings: AssetOptions;
  readonly elapsed: number;
  readonly phase: string;
  readonly finished: boolean;
  readonly duration: number;
  readonly lifecycle: { start?: number; end?: number; hitEnd?: number };
  update(deltaSeconds: number, camera?: THREE.Camera): void;
  reset(options?: Record<string, unknown>): void;
  cancel(...args: unknown[]): unknown;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
  getImpactSchedule(...args: unknown[]): unknown;
  getActiveParticleCount(...args: unknown[]): unknown;
  setStrikes(...args: unknown[]): unknown;
  setGroundHeightFn(...args: unknown[]): unknown;
  onImpact(...args: unknown[]): unknown;
  onPhaseChange(...args: unknown[]): unknown;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
