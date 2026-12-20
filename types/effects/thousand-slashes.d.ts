// Generated TypeScript declarations for 00GameDevs effect:thousand-slashes
// Source: https://00gamedevs.com/downloads/effects/thousand-slashes.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ff5514" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 2 | range: 0.25..4 | Blade thickness multiplier. */
  detail?: number;
  /** default: 1 | range: 0.125..1 | Count of secondary slashes, ink strokes and ground marks. */
  density?: number;
  /** default: 2.5 | range: 1..8 | Total one-shot duration at speed 1; slash cadence and the closing fade keep their own timing. */
  duration?: number;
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
  setCameraPosition(worldPosition: THREE.Vector3 | [number, number, number]): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
