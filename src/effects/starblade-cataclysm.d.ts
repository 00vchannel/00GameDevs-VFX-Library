// Generated TypeScript declarations for 00GameDevs effect:starblade-cataclysm
// Source: https://00gamedevs.com/downloads/effects/starblade-cataclysm.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ffd35a" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 */
  detail?: number;
  /** default: 0.5 | range: 0.125..1 */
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
  stop(): void;
  reset(options?: Record<string, unknown>): void;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  setObject(model: THREE.Object3D | null, options?: { height?: number; rotation?: [number, number, number] }): THREE.Object3D | null;
  setSweepPath(start: THREE.Vector3, end: THREE.Vector3): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
