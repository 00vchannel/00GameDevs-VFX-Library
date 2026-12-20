// Generated TypeScript declarations for 00GameDevs effect:sustained-arc
// Source: https://00gamedevs.com/downloads/effects/sustained-arc.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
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
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
  prepareRender(camera: THREE.Camera): void;
  setLayer(index?: number): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
