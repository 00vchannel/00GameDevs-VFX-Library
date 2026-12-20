// Generated TypeScript declarations for 00GameDevs effect:hyperdimensional-meteor-arrow
// Source: https://00gamedevs.com/downloads/effects/hyperdimensional-meteor-arrow.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 60 | range: 12..60 | Number of arrows and corresponding impacts, spread across the original cast. */
  quantity?: number;
  /** default: 1 | range: 0.5..1.75 | Scale of the arrow and its trail; does not move the landing point. */
  arrowSize?: number;
  /** default: 1 | range: 0.5..1.5 | Size and spread of the effects around each landing point. */
  blastSize?: number;
  /** default: 1 | range: 0..2 | Brightness of the outer impact glow and shock rings; the central flash remains. */
  blastGlow?: number;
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
