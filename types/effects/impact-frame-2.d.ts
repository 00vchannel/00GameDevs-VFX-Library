// Generated TypeScript declarations for 00GameDevs effect:impact-frame-2
// Source: https://00gamedevs.com/downloads/effects/impact-frame-2.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ffffff" */
  color?: string;
  /** default: 1 | range: 0.5..1.6 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..2 | Ink stroke strength. */
  detail?: number;
  /** default: 1 | range: 0.125..1 | Density of ink flecks and fine speed streaks. */
  density?: number;
  /** default: "#000000" | Dark ink tint. */
  secondaryColor?: string;
  /** default: 1 | range: 0..1 | Mix original color and live black-and-white processing. */
  strength?: number;
  /** default: 1 | range: 0..2 | Stretch ink strokes from visible object boundaries. */
  dragLength?: number;
  /** default: 0.68 | range: 0..1 | Weight of environment contours and dry brush marks. */
  backgroundInk?: number;
  /** default: 1 | range: 0.25..2 | Scene exposure before ink shading. */
  sceneContrast?: number;
  /** default: 1 | range: 0..1 | Star and radial ink strength, independent of the scene. */
  starPower?: number;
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
  seekVisual(...args: unknown[]): unknown;
  setCenter(center: { x: number; y: number }): void;
  setTarget(position: THREE.Vector3 | [number, number, number]): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
