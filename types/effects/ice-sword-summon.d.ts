// Generated TypeScript declarations for 00GameDevs effect:ice-sword-summon
// Source: https://00gamedevs.com/downloads/effects/ice-sword-summon.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.5..1.5 | Scale of the sword, ground circle and hit radius. */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..1.5 | Density of ice and snow particles. */
  density?: number;
  /** default: 170127 | range: 1..2147483647 | Repeatable particle layout. */
  seed?: number;
  /** default: 1 | range: 0.55..3 | Animation time when the blade hits the ground. Divide by speed for game seconds. */
  impactTime?: number;
  /** default: 3 | range: 1.5..5 | Ground hit radius before scaling. Multiply by size for the effective radius. */
  radius?: number;
  /** default: 2 | range: 0.5..3 | Size multiplier for each ice spike. The positions of the rings stay fixed. */
  spikeSize?: number;
  /** default: 4.8 | range: 2..8 | Visual radius of the ice rings and both explosions before scaling. Damage radius stays fixed. */
  blastRadius?: number;
  /** default: 5 | range: 0.5..8 | Animation seconds between landing and the final blast. Only the landing triggers a hit. */
  holdTime?: number;
  /** default: 15 | range: -30..30 | Blade tilt in degrees from vertical. */
  tilt?: number;
  /** default: 1 | range: 0..1.8 | Soft glow intensity. */
  glow?: number;
  /** default: "#52ceff" | Main ice color. */
  iceColor?: string;
  /** default: "#e1fcff" | Light at the core of the blade. */
  coreColor?: string;
  /** default: "#164382" | Deep ice color. */
  deepColor?: string;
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
  setTime(seconds: number): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
