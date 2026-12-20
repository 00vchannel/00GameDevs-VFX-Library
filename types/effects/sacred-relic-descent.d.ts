// Generated TypeScript declarations for 00GameDevs effect:sacred-relic-descent
// Source: https://00gamedevs.com/downloads/effects/sacred-relic-descent.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#f5cc75" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 */
  detail?: number;
  /** default: 0.5 | range: 0.125..1 */
  density?: number;
  /** default: 1 | range: 0.5..1.5 */
  spread?: number;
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
  setObject(model: THREE.Object3D | null, options?: { height?: number; rotation?: [number, number, number] }): THREE.Object3D | null;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
