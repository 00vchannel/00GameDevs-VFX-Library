// Generated TypeScript declarations for 00GameDevs effect:magic-clock-summon
// Source: https://00gamedevs.com/downloads/effects/magic-clock-summon.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ffbd64" | Magic circle and clock frame. */
  color?: string;
  /** default: 1 | range: 0.5..2 | Clock size multiplier, independent of the ground circle and hit radius. */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0..1.5 | Decorative stardust density. */
  density?: number;
  /** default: 91871 | range: 1..2147483647 | Repeatable particle layout. */
  seed?: number;
  /** default: 12 | range: 0.5..30 | Total animation seconds for 12 counterclockwise ticks after assembly. Set to 12 for one tick per animation second. Changing only this value moves the impact time within its limits. An explicit hitTime takes priority and leaves at least one second for assembly. */
  sustainDuration?: number;
  /** default: 21 | range: 2..39 | Impact time in animation seconds. Divide by speed to obtain elapsed game seconds. */
  hitTime?: number;
  /** default: 3 | range: 1..8 | Ground circle and hit radius in local scene units, independent of clock size. The outer shockwave is visual only. */
  radius?: number;
  /** default: 1 | range: 0..3 | Orbit speed multiplier. Does not change hit timing. */
  orbitSpeed?: number;
  /** default: 1 | range: 0..2 | Soft glow intensity. */
  glow?: number;
  /** default: "#89eaff" | Clock numerals. */
  runeColor?: string;
  /** default: "#8c60ff" | Nebula inside the dial. */
  nebulaColor?: string;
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
  stop(): void;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  setTime(seconds: number): void;
  getHitState(...args: unknown[]): unknown;
  containsPoint(...args: unknown[]): unknown;
  setLayerVisible(index: number, visible: boolean): void;
  getLayerNames(...args: unknown[]): unknown;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
