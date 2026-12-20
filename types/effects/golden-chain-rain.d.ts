// Generated TypeScript declarations for 00GameDevs effect:golden-chain-rain
// Source: https://00gamedevs.com/downloads/effects/golden-chain-rain.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ffd166" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 */
  detail?: number;
  /** default: 0.5 | range: 0.125..1 */
  density?: number;
  /** default: true | Axis-aligned sprite chain links with animated liquid patterns and endpoint clipping; reduces geometry, approximates close-up depth. */
  spriteChains?: boolean;
  /** default: 8 | range: 1..12 */
  quantity?: number;
  /** default: 1 | range: 0.5..2 */
  spread?: number;
  /** default: 0.7 | range: 0.25..3 */
  textureDensity?: number;
  /** default: 0.15 | range: 0..5 | Crack-local soft bloom strength multiplier; 0 disables the outer glow, 0.15 is the default, 1 is the original full strength, 5 is maximum. Does not change crack core, particles, source ripples or timeline. */
  crackBloom?: number;
  /** default: 1 | range: 0.25..3 | Width multiplier of crack-local soft glow, default 1, 0.25–3. Independent of strength; 0.20 local units at 1, scaled by size. Rising crack chips travel twice the previous height over the same lifetime. */
  crackBloomSpread?: number;
}

export const defaultOptions: AssetOptions;

export interface AssetInstance {
  readonly group: THREE.Group;
  readonly settings: AssetOptions;
  readonly elapsed: number;
  readonly phase: string;
  readonly finished: boolean;
  readonly lifecycle: { start?: number; end?: number; hitEnd?: number };
  update(deltaSeconds: number, camera?: THREE.Camera): void;
  stop(): void;
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  reset(options?: Record<string, unknown>): void;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
