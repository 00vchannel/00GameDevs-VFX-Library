// Generated TypeScript declarations for 00GameDevs effect:dark-pillar-burst
// Source: https://00gamedevs.com/downloads/effects/dark-pillar-burst.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 | Legacy overall scale */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 2 | range: 0.25..2 | Ground magic circle diameter only */
  circleDiameter?: number;
  /** default: 1 | range: 0.25..2 | Column height */
  pillarHeight?: number;
  /** default: 2 | range: 0.25..4 | Column diameter */
  pillarWidth?: number;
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
}
export default function createVFX(options?: AssetOptions): AssetInstance;
