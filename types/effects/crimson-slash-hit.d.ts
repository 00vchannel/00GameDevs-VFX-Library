// Generated TypeScript declarations for 00GameDevs effect:crimson-slash-hit
// Source: https://00gamedevs.com/downloads/effects/crimson-slash-hit.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.35..2.2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..1 | GPU-analytic particle density ratio for rays, sparks, charred shards, and rising embers (0.25-1.0, default 1.0); hero cut and starburst stay intact. */
  density?: number;
  /** default: 0 | range: 0..360 | Single-slider global hue rotation in degrees (0-360, default 0) that harmonizes all 16 layers cleanly while preserving white-hot core readability. */
  hueShiftDeg?: number;
  /** default: 1 | range: 0..2 | Global color saturation multiplier (0.0-2.0, default 1.0); lowering creates a cold monochrome ink-silver slash impact. */
  saturation?: number;
  /** default: 4.4 | range: 1.6..7.5 | Diagonal blade-cut fissure length in local scene units (1.6-7.5, default 4.4), synchronized 1-to-1 with the oriented 3D slash hitbox. */
  cutLength?: number;
  /** default: 1.55 | range: 0.6..3.2 | Impact starburst, shock-arc, and spark burst radius in local scene units (0.6-3.2, default 1.55), synchronized 1-to-1 with the core hit sphere. */
  impactRadius?: number;
  /** default: -26 | range: -85..85 | Roll angle in degrees (-85 to 85, default -26) orienting the diagonal cut fissure, cross needle, spark fan, and 3D hitbox together. */
  cutAngleDeg?: number;
  /** default: 0 | range: 0..0.25 | Delay in seconds before the impact burst fires (0.0-0.25, default 0.0 for instant on-contact hit), synced 1-to-1 with onHit() and camera shake. */
  hitTime?: number;
  /** default: 0.12 | range: 0.04..0.3 | Active combat hit-window duration in seconds (0.04-0.30, default 0.12) queried via isHitWindowActive(), getActiveHitboxes(), and testSphereHit(). */
  hitWindowDuration?: number;
  /** default: 1.12 | range: 0.45..1.85 | Overall emissive luminance multiplier across the starburst core, blade fissure, crackle veins, and sparks (0.45-1.85, default 1.12). */
  intensity?: number;
  /** default: 1 | range: 0..1.5 | Painterly calligraphic ink rim, splatter contrast, and dry-brush groove strength (0.0-1.5, default 1.0). */
  brushContrast?: number;
  /** default: 1 | range: 0.25..2 | Outward velocity multiplier for lance rays, directional hit sparks, and explosive cinder shards (0.25-2.0, default 1.0). */
  sparkEnergy?: number;
  /** default: 1 | range: 0..2 | Built-in calibrated Level-2 selective linear glow strength (0.0-2.0, default 1.0); 0 skips offscreen glow passes. */
  glowIntensity?: number;
  /** default: "#d8161a" | Primary slash-hit color driving the diagonal cut tear, rotating broken shock-sickles, splash ribbons, and ground bounce while automatically harmonizing the charred ink rim and air-shear smoke. */
  colorCrimson?: string;
  /** default: "#ffb426" | Inner burst flame color driving the starburst flare, angular fracture crackle, and bright sparks while automatically harmonizing the incandescent white-gold core. */
  colorGold?: string;
  /** default: 8 | range: -45..45 | Vertical pitch tilt angle in degrees (-45 to 45, default 8) for the 3D slash-hit plane. */
  cutPitchDeg?: number;
  /** default: 1.55 | range: 0..8 | Local height above groundY where the slash-hit core sits (0-8, default 1.55); playAt() derives this automatically from hitPoint.y - groundY. */
  originHeight?: number;
  /** default: 0.9 | range: 0.45..1.8 | Total visual duration in seconds at speed 1 (0.45-1.80, default 0.90). */
  duration?: number;
  /** default: "+z" | Local forward axis ("+z" default or "+x"). */
  forwardAxis?: "+z" | "+x";
  /** default: "auto" | Color encoding mode ("auto" outputs sRGB for direct rendering and switches to linear HDR inside fx.render(); "linear" for external HDR bloom composers; "srgb" for direct forward games). */
  outputColorSpace?: "auto" | "linear" | "srgb";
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
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  setTime(seconds: number): void;
  playAt(...args: unknown[]): unknown;
  cancel(...args: unknown[]): unknown;
  getTimeline(...args: unknown[]): unknown;
  getHitSchedule(...args: unknown[]): unknown;
  getActiveHitboxes(...args: unknown[]): unknown;
  isHitWindowActive(...args: unknown[]): unknown;
  testSphereHit(...args: unknown[]): unknown;
  setLayerVisible(index: number, visible: boolean): void;
  setAllLayersVisible(...args: unknown[]): unknown;
  getLayerNames(...args: unknown[]): unknown;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
