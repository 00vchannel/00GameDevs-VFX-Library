// Generated TypeScript declarations for 00GameDevs effect:interactive-ground-fog
// Source: https://00gamedevs.com/downloads/effects/interactive-ground-fog.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.3..2 */
  density?: number;
  /** default: 1 | range: 0.3..2 */
  strength?: number;
  /** default: 1 | range: 0..2 */
  swirl?: number;
  /** default: 1 | range: 0.5..2 */
  recovery?: number;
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
  prepare(renderer: THREE.WebGLRenderer): void;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
  blast(position: THREE.Vector3 | [number, number, number], direction: THREE.Vector3 | [number, number, number]): void;
  stir(position: THREE.Vector3 | [number, number, number], velocity: THREE.Vector3 | [number, number, number], gain?: number): void;
  setObstacle(position: THREE.Vector3 | [number, number, number], velocity: THREE.Vector3 | [number, number, number]): void;
  setTerrain(heightAt: (x: number, z: number) => number): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
