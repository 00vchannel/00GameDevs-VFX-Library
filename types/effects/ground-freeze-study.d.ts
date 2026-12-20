// Generated TypeScript declarations for 00GameDevs effect:ground-freeze-study
// Source: https://00gamedevs.com/downloads/effects/ground-freeze-study.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#d4e8ed" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1.1 | range: 0..3 */
  bloom?: number;
  /** default: 1 | range: 0..3 */
  shiny?: number;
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
  setOptions(options: Partial<AssetOptions>): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
  dispose(): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
