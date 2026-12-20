// Generated TypeScript declarations for 00GameDevs effect:stellar-explosion
// Source: https://00gamedevs.com/downloads/effects/stellar-explosion.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ff3719" | Seal and explosion color. */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 | Brightness of stars and embers. */
  detail?: number;
  /** default: 1 | range: 0.125..1 */
  density?: number;
  /** default: 1 | range: 0.6..1.4 | Horizontal blast reach. */
  spread?: number;
  /** default: "#28dfff" | Inward currents and cool starlight. */
  secondaryColor?: string;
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
}
export default function createVFX(options?: AssetOptions): AssetInstance;
