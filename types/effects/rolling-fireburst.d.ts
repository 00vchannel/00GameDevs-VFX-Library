// Generated TypeScript declarations for 00GameDevs effect:rolling-fireburst
// Source: https://00gamedevs.com/downloads/effects/rolling-fireburst.js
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
  readonly duration: number;
  readonly lifecycle: { start?: number; end?: number; hitEnd?: number };
  update(deltaSeconds: number, camera?: THREE.Camera): void;
  reset(options?: Record<string, unknown>): void;
  rerollDebris(): void;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
