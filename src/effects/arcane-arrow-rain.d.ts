// Generated TypeScript declarations for 00GameDevs effect:arcane-arrow-rain
// Source: https://00gamedevs.com/downloads/effects/arcane-arrow-rain.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#9700ff" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 */
  detail?: number;
  /** default: 0.5 | range: 0.125..1 */
  density?: number;
  /** default: 64 | range: 8..128 | Total arcane arrows in the single cast; the center lands first and the outer ring follows. Decorative density never removes arrows. */
  quantity?: number;
  /** default: 1 | range: 0.5..2 | Horizontal spread of landing points (0.5-2, default 1). Does not change arrow size, fall height or timing. */
  spread?: number;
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
