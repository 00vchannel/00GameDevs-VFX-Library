// Generated TypeScript declarations for 00GameDevs effect:watercolor-rose
// Source: https://00gamedevs.com/downloads/effects/watercolor-rose.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ed173c" | Rose petals and drifting pigment. */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 | Pigment contrast and edge highlights. */
  detail?: number;
  /** default: 0.8 | range: 0.125..1 | Density of slowly drifting pollen, star glints and glowing dust. Petal count stays fixed. */
  density?: number;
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
}
export default function createVFX(options?: AssetOptions): AssetInstance;
