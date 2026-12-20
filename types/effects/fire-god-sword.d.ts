// Generated TypeScript declarations for 00GameDevs effect:fire-god-sword
// Source: https://00gamedevs.com/downloads/effects/fire-god-sword.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: "#fff5c4" */
  coreColor?: string;
  /** default: "#ff7a14" */
  flameColor?: string;
  /** default: "#9c1224" */
  deepColor?: string;
  /** default: "#1c141d" */
  cloudColor?: string;
  /** default: 1 | range: 0..3 */
  glowIntensity?: number;
  /** default: 1 | range: 0..3 */
  turbulence?: number;
  /** default: 1 | range: 0.5..2 */
  blastScale?: number;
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
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
