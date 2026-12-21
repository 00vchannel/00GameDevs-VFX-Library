// Generated TypeScript declarations for 00GameDevs effect:ice-shard
// Source: https://00gamedevs.com/downloads/effects/ice-shard.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..1 | Decorative ice chip, ballistic shrapnel, cryo-vapor, and snowflake diamond dust density multiplier (0.25-1.00, default 1.00); main lance and bloom crown remain intact. */
  density?: number;
  /** default: 1.05 | range: 0.45..1.85 | Overall luminance multiplier across the frost sigil, crystal lance, impact bloom crown, and glowing ground frost cracks (0.45-1.85, default 1.05). */
  intensity?: number;
  /** default: 1.15 | range: 0.4..1.85 | Crystal facet bevel contrast and specular sharpness multiplier on the lance and 18-spire bloom crown (0.40-1.85, default 1.15). */
  crystalSharpness?: number;
  /** default: 1 | range: 0..1.8 | Helical frost ribbon, Mach bow wake, and ground rime trail intensity multiplier (0.00-1.80, default 1.00); 0 hides the flight wake. */
  trailIntensity?: number;
  /** default: 1 | range: 0.5..1.7 | Independent scale multiplier for the impact crystal bloom crown and obsidian frost crater without altering flight distance (0.50-1.70, default 1.00). */
  impactScale?: number;
  /** default: 1 | range: 0..2.2 | Single-pass volumetric optical aura intensity around the frost sigil, flying dart, and impact core (0.00-2.20, default 1.00); 0 disables optical aura sprites. */
  glowIntensity?: number;
  /** default: "#f2fdff" | White-hot crystal core, bevel specular highlight, and impact starburst heart color. */
  colorCore?: string;
  /** default: "#4ee8ff" | Primary glacial cyan crystal edge, helical ribbon, and frost rune color. */
  colorPrimary?: string;
  /** default: "#1070e8" | Mid-tone glacial cobalt crystal body and translucent refracted interior color. */
  colorMid?: string;
  /** default: "#061b4d" | Deep abyssal navy obsidian crater shadow and dark crystal core absorption color. */
  colorDeep?: string;
  /** default: "#8b5cf6" | Aurora violet iridescent dispersion rim and secondary energy arc accent color. */
  colorAccent?: string;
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
  aim(...args: unknown[]): unknown;
  recycle(...args: unknown[]): unknown;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
