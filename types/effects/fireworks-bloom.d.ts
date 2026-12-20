// Generated TypeScript declarations for 00GameDevs effect:fireworks-bloom
// Source: https://00gamedevs.com/downloads/effects/fireworks-bloom.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#00e5ff" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.35..1 | Decorative glitter stardust and cloud density multiplier. */
  density?: number;
  /** default: "#ff0055" | Secondary rose-crimson firework burst tint. */
  colorB?: string;
  /** default: "#ffcc00" | Tertiary golden-amber willow and sunburst tint. */
  colorC?: string;
  /** default: "#0066ff" | Quaternary cobalt-sapphire firework burst tint. */
  colorD?: string;
  /** default: 36 | range: 4..36 | Total number of firework shells launched across the 5-second show (4–36). */
  fireworkCount?: number;
  /** default: 1 | range: 0.6..1.8 | Firework burst radius multiplier. */
  burstSize?: number;
  /** default: 1 | range: 0..2.2 | Selective outer glow intensity; 0 turns bloom off. */
  glowIntensity?: number;
  /** default: 1 | range: 0.4..1.8 | Gravity droop intensity for chrysanthemum trails and weeping willow cascades. */
  gravityDroop?: number;
  /** default: 1 | range: 0.5..1.8 | Horizontal spread of mortar launch tubes and aerial burst positions. */
  launchSpread?: number;
  /** default: 0 | range: -180..180 | Global hue rotation in degrees across all firework palettes. */
  hueShift?: number;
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
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
