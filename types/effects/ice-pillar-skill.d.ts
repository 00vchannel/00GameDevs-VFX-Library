// Generated TypeScript declarations for 00GameDevs effect:ice-pillar-skill
// Source: https://00gamedevs.com/downloads/effects/ice-pillar-skill.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#22b8f0" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 | Ice rim light intensity multiplier. */
  detail?: number;
  /** default: 0.65 | range: 0.125..1 | Cold mist opacity; does not change pillar or shard count. */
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
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  reset(options?: Record<string, unknown>): void;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  shatterNow(): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
