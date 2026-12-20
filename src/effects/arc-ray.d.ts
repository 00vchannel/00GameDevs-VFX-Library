// Generated TypeScript declarations for 00GameDevs effect:arc-ray
// Source: https://00gamedevs.com/downloads/effects/arc-ray.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#2878ff" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 */
  detail?: number;
  /** default: 0.5 | range: 0.125..1 */
  density?: number;
  /** default: 6 | range: 1..12 */
  quantity?: number;
}

export const defaultOptions: AssetOptions;

export interface AssetInstance {
  readonly group: THREE.Group;
  readonly settings: AssetOptions;
  readonly elapsed: number;
  readonly phase: string;
  readonly finished: boolean;
  readonly lifecycle: { start?: number; end?: number; hitEnd?: number };
  update(deltaSeconds: number, camera?: THREE.Camera): void;
  stop(): void;
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  reset(options?: Record<string, unknown>): void;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  setEndpoints(start: THREE.Vector3 | [number, number, number], end: THREE.Vector3 | [number, number, number], normal?: THREE.Vector3 | [number, number, number]): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
