// Generated TypeScript declarations for 00GameDevs effect:precision-sword-rain
// Source: https://00gamedevs.com/downloads/effects/precision-sword-rain.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..1 | Decorative spark needle, golden shard, dust, and star density multiplier (0.25-1.00, default 1.00); all 40 swords stay intact. */
  density?: number;
  /** default: 1.15 | range: 0.45..1.65 | Individual sculpted light-sword scale multiplier (0.45-1.65, default 1.15) without resizing the sky dome. */
  swordScale?: number;
  /** default: 1 | range: 0.5..1.5 | Sky-dome radius multiplier for the 40 suspended magic circles (0.50-1.50, default 1.00). */
  domeRadius?: number;
  /** default: 1.05 | range: 0.4..2 | Overall luminance multiplier across swords, magic circles, plunge beams, and ground impacts (0.40-2.00, default 1.05). */
  intensity?: number;
  /** default: 1.2 | range: 0.25..2 | Plunge plasma beam and sonic-boom trail persistence multiplier (0.25-2.00, default 1.20). */
  trailLength?: number;
  /** default: 1.15 | range: 0.25..2.2 | Upward drift distance multiplier for closing golden dissolve shards and dust (0.25-2.20, default 1.15). */
  dissolveDrift?: number;
  /** default: 1 | range: 0..2.2 | Built-in calibrated Level-2 selective linear glow strength (0-2.2, default 1.0); 0 disables offscreen glow passes. */
  glowIntensity?: number;
  /** default: "#fffdf4" | White-hot blade core and burst center color. */
  colorCore?: string;
  /** default: "#5ce1ff" | Primary blade body, magic circle energy, and shockwave cyan tint. */
  colorPrimary?: string;
  /** default: "#ffca3a" | Golden cathedral astrolabe accent, crossguard, and sonic-boom highlight tint. */
  colorAccent?: string;
  /** default: "#1d3ce0" | Deep cobalt blade depth, vortex rim, and shadow contrast tint. */
  colorDeep?: string;
  /** default: "#ffd046" | Act 3 head-first golden dissolve fire, shards, and floating ember color. */
  colorSpark?: string;
  /** default: "high" */
  quality?: "high" | "medium" | "low";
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
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
