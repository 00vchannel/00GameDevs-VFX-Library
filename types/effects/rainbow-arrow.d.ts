// Generated TypeScript declarations for 00GameDevs effect:rainbow-arrow
// Source: https://00gamedevs.com/downloads/effects/rainbow-arrow.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.125..1 | Decorative charge needles, flight stardust, and impact crystal rain density multiplier (0.125-1.0, default 1.0). */
  density?: number;
  /** default: 1 | range: 0..2.2 | Calibrated Level-2 selective linear glow strength (0-2.2, default 1.0); 0 disables offscreen glow passes. */
  glowIntensity?: number;
  /** default: 1 | range: 0.25..2.5 | Rainbow ribbon tail undulation and flight slipstream speed multiplier (0.25-2.5, default 1.0). */
  waveSpeed?: number;
  /** default: 1 | range: 0.2..2 | Ribbon wave displacement amplitude multiplier along the arrow tail (0.2-2.0, default 1.0). */
  waveAmp?: number;
  /** default: 1 | range: 0.5..1.8 | Radial flare spread multiplier of the rainbow tail ribbons and aurora wake (0.5-1.8, default 1.0). */
  tailSpread?: number;
  /** default: 1.05 | range: 0.45..1.85 | Overall bow, arrowhead, rainbow ribbon, and impact luminance multiplier (0.45-1.85, default 1.05). */
  intensity?: number;
  /** default: 1.15 | range: 0..2 | Arrowhead diffraction flares, twinkling stars, and impact starburst intensity multiplier (0-2.0, default 1.15). */
  starIntensity?: number;
  /** default: 1.15 | range: 0.5..1.6 | Rainbow spectrum chroma saturation multiplier (0.5-1.6, default 1.15). */
  saturation?: number;
  /** default: "#f6fcff" | Incandescent crystal arrow core, braided light waist, and starburst highlight color. */
  colorCore?: string;
  /** default: "#ff1a8c" | Primary vibrant magenta spectrum stop across ribbons, bow aura, and impact arcs. */
  colorMagenta?: string;
  /** default: "#ffe429" | Luminous gold spectrum stop across warm painterly tail ribbons and sunburst lances. */
  colorGold?: string;
  /** default: "#00f296" | Emerald-mint spectrum stop weaving through ribbons, shock rings, and crystal shards. */
  colorEmerald?: string;
  /** default: "#00d8ff" | Electric cyan spectrum stop highlighting slipstream cones, pierce bells, and facets. */
  colorCyan?: string;
  /** default: "#7b2cff" | Deep violet spectrum stop giving contrast, dark ribbon folds, and space-glass edges. */
  colorViolet?: string;
  /** default: "ultra" */
  quality?: "ultra" | "high" | "medium";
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
  stop(): void;
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  fire(options?: { pointId?: string; target?: THREE.Vector3 | [number, number, number] }): void;
  setDirection(direction: THREE.Vector3 | [number, number, number], speed?: number): void;
  setEndpoints(start: THREE.Vector3 | [number, number, number], end: THREE.Vector3 | [number, number, number], normal?: THREE.Vector3 | [number, number, number]): void;
  setContinuous(...args: unknown[]): unknown;
  getTipOffset(...args: unknown[]): unknown;
  getTipWorldPosition(...args: unknown[]): unknown;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
