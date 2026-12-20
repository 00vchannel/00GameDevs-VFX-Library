// Generated TypeScript declarations for 00GameDevs effect:billowing-airburst
// Source: https://00gamedevs.com/downloads/effects/billowing-airburst.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ff7a24" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 */
  detail?: number;
  /** default: 0.5 | range: 0.125..1 */
  density?: number;
  /** default: 4 | range: 2..6 */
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
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
