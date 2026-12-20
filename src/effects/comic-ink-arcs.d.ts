// Generated TypeScript declarations for 00GameDevs effect:comic-ink-arcs
// Source: https://00gamedevs.com/downloads/effects/comic-ink-arcs.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 0 | range: 0..7 */
  inkStyle?: number;
  /** default: 9 | range: 0..32 */
  inkArcCount?: number;
  /** default: 0.25 | range: 0.25..3 */
  inkArcWidth?: number;
  /** default: 0.9 | range: 0.25..2 */
  inkArcLength?: number;
  /** default: 0.7 | range: 0.5..2 */
  inkRadius?: number;
  /** default: 1 | range: 0.25..2 */
  inkSpeed?: number;
  /** default: 0 | range: 0..1 */
  inkIrregularity?: number;
  /** default: 0.46 | range: 0..1 */
  inkDryness?: number;
  /** default: 0.9 | range: 0.1..1 */
  inkOpacity?: number;
  /** default: 0.75 | range: 0.2..1.5 */
  inkArcDuration?: number;
  /** default: 0.45 | range: 0.2..0.8 */
  inkFadeStart?: number;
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
