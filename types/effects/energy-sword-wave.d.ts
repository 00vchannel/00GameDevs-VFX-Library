// Generated TypeScript declarations for 00GameDevs effect:energy-sword-wave
// Source: https://00gamedevs.com/downloads/effects/energy-sword-wave.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 | Brightness multiplier. */
  detail?: number;
  /** default: 5 | range: 1..5 */
  quantity?: number;
  /** default: 1 | range: 0.25..2 | Multiplier of a 60-degree fan; one wave travels straight ahead. */
  spread?: number;
  /** default: "azure" */
  theme?: "azure" | "crimson" | "void" | "solar";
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
}
export default function createVFX(options?: AssetOptions): AssetInstance;
