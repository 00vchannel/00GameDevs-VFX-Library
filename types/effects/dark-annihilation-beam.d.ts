// Generated TypeScript declarations for 00GameDevs effect:dark-annihilation-beam
// Source: https://00gamedevs.com/downloads/effects/dark-annihilation-beam.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: "#ff0868" */
  color?: string;
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.35..1 | Instanced sparks, ink clots, shards and debris density (0.35-1.0); keeps main beam and orb intact. */
  density?: number;
  /** default: "#6d1cff" | Outer cosmic backlight and aura tint. */
  outerAuraColor?: string;
  /** default: 1 | range: 0.4..2.2 | Beam column cross-section thickness only; emitter orb, range and ground impact stay unchanged. */
  beamRadius?: number;
  /** default: 1 | range: 0.4..2 | Emitter black-hole sphere, accretion vortex, sigil rings and orbiting crystals scale only. */
  orbScale?: number;
  /** default: 1 | range: 0.4..2 | Ground impact explosion, shockwaves, volcanic plumes, smoke and scorch trench width scale only. */
  impactScale?: number;
  /** default: 1 | range: 0.3..2.5 | Erupting ground boulders and flying rubble size multiplier. */
  rockScale?: number;
  /** default: 1 | range: 0.2..2 | Void-ink sheath serration and coronal flame turbulence multiplier. */
  inkTurbulence?: number;
  /** default: 1 | range: 0..2.2 | Selective glow bloom strength; 0 disables bloom. */
  glowIntensity?: number;
  /** default: 4 | range: 1..12 | Sustained laser firing duration in seconds (1.0-12.0, default 4.0); charge (2.0s) and collapse (1.0s) keep their own timing. */
  beamDuration?: number;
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
  setEndpoints(start: THREE.Vector3 | [number, number, number], end: THREE.Vector3 | [number, number, number], normal?: THREE.Vector3 | [number, number, number]): void;
  setEmitter(position: THREE.Vector3 | [number, number, number]): void;
  setTarget(position: THREE.Vector3 | [number, number, number]): void;
  setAim(targetWorld: THREE.Vector3 | { x: number; y: number; z: number }): void;
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
