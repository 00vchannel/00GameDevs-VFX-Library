// Generated TypeScript declarations for 00GameDevs effect:thunderstorm
// Source: https://00gamedevs.com/downloads/effects/thunderstorm.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#28b8ff" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: "#a855f7" | Secondary electric gradient, branch tint and storm canopy glow color. */
  secondaryColor?: string;
  /** default: "#324260" | Base cumulonimbus storm cloud tint. */
  cloudColor?: string;
  /** default: "#ff8528" | Impact spark and glowing ember tint. */
  sparkColor?: string;
  /** default: 1 | range: 0.25..1.22 | Lightning strike density multiplier (0.25-1.22, default 1.0). */
  strikeDensity?: number;
  /** default: 1 | range: 0.25..2 | Lightning bolt thickness multiplier (0.25-2.0, default 1.0). */
  boltThickness?: number;
  /** default: 1 | range: 0..2 | Rain intensity multiplier (0-2.0, default 1.0); 0 disables rain. */
  rainIntensity?: number;
  /** default: 2 | range: 1..3 | Storm cloud height multiplier (1.0-3.0, default 2.0). */
  cloudHeight?: number;
  /** default: 1 | range: 0.25..2 | Storm cloud swirl speed multiplier (0.25-2.0, default 1.0). */
  swirlSpeed?: number;
  /** default: 1 | range: 0.25..2 | Cloud and plasma edge erosion sharpness (0.25-2.0, default 1.0). */
  erosionSharpness?: number;
  /** default: 0 | range: 0..2 | Optical bloom intensity (0-2.0, default 0); 0 disables bloom. */
  bloomIntensity?: number;
  /** default: "high" */
  quality?: "high" | "mobile";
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
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
