// Generated TypeScript declarations for 00GameDevs effect:energy-blade-flying-slash
// Source: https://00gamedevs.com/downloads/effects/energy-blade-flying-slash.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#0095ff" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 | Glow intensity multiplier. */
  detail?: number;
  /** default: 1 | range: 0.125..1 | Changes secondary debris and sparks; the primary crescents and their hit count stay intact. */
  density?: number;
  /** default: 8 | range: 1..16 */
  quantity?: number;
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
