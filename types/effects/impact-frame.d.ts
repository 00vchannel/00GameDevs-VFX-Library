// Generated TypeScript declarations for 00GameDevs effect:impact-frame
// Source: https://00gamedevs.com/downloads/effects/impact-frame.js
// License: MIT
import type * as THREE from 'three';
import type { Pass } from 'three/addons/postprocessing/Pass.js';

export interface AssetOptions {
  /** default: 0.5 | range: 0..1 */
  threshold?: number;
  /** default: 0.05 | range: 0..1 */
  softness?: number;
  /** default: 0.65 | range: 0..1 */
  strokeLength?: number;
  /** default: 0.65 | range: 0..1 */
  inkDensity?: number;
  /** default: 0.35 | range: 0..1 */
  backgroundSuppression?: number;
  /** default: 1 | range: 0.25..2 */
  starSize?: number;
  /** default: 1 | range: 0..1 */
  starStrength?: number;
  /** default: [{"pose":"silhouette","mode":"inverted","durationMs":66.66666666666667,"intensity":1},{"pose":"tear","mode":"monochrome","durationMs":66.66666666666667,"intensity":1},{"pose":"burst","mode":"inverted","durationMs":66.66666666666667,"intensity":1},{"pose":"clean","mode":"monochrome","durationMs":33.333333333333336,"intensity":1},{"pose":"release","mode":"inverted","durationMs":33.333333333333336,"intensity":1},{"pose":"detonate","mode":"inverted","durationMs":66.66666666666667,"intensity":1},{"pose":"shock","mode":"monochrome","durationMs":66.66666666666667,"intensity":1}] */
  sequence?: Array<Record<string, unknown>>;
}

export const defaultOptions: AssetOptions;

export interface ImpactFramePassInstance extends Pass {
  readonly active: boolean;
  readonly elapsed: number;
  readonly duration: number;
  readonly settings: AssetOptions;
  trigger(center?: { x: number; y: number }, direction?: { x: number; y: number } | null): boolean;
  setCenter(center: { x: number; y: number }): void;
  setDirection(direction: THREE.Vector3 | [number, number, number], speed?: number): void;
  setSubjects(scene: THREE.Scene | null, camera?: THREE.Camera, subjects?: THREE.Object3D[]): void;
  setSubjectMask(texture: THREE.Texture | null): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  update(deltaSeconds: number, camera?: THREE.Camera): void;
  reset(options?: Record<string, unknown>): void;
  setOptions(options: Partial<AssetOptions>): void;
  setSize(width: number, height: number): void;
  dispose(): void;
}
export default function createImpactFramePass(options?: AssetOptions): ImpactFramePassInstance;
