// Generated TypeScript declarations for 00GameDevs effect:five-thunder-lances
// Source: https://00gamedevs.com/downloads/effects/five-thunder-lances.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: "#fff8e2" | Incandescent spear core, pillar core and blast highlight tint. */
  coreColor?: string;
  /** default: "#ffb829" | Primary thunder lance, magic circle, pillar body, spark and light tint. */
  midColor?: string;
  /** default: "#c44205" | Outer plasma halo, pillar edge and glowing basalt fracture tint. */
  outerColor?: string;
  /** default: 1 | range: 0.4..1.8 | Overall burst energy intensity multiplier (0.4-1.8, default 1.0). */
  energyIntensity?: number;
  /** default: 2 | range: 0..4 | Arc jaggedness and pillar plasma turbulence multiplier (0-4.0, default 2.0). */
  jitterScale?: number;
  /** default: 1 | range: 0.4..2 | Independent five-pillar height multiplier (0.4-2.0, default 1.0). */
  pillarHeight?: number;
  /** default: 1 | range: 0.4..2 | Independent five-pillar thickness multiplier (0.4-2.0, default 1.0). */
  pillarRadius?: number;
  /** default: 1 | range: 0.5..1.8 | Ground circle diameter and flanking lance landing spread multiplier (0.5-1.8, default 1.0). */
  formationSpread?: number;
  /** default: 1 | range: 0.5..2 | Independent thunder lance size multiplier (0.5-2.0, default 1.0). */
  spearScale?: number;
  /** default: 1 | range: 0.25..1 | Particle, cloud, debris and wisp density multiplier (0.25-1.0, default 1.0). */
  density?: number;
  /** default: 2.45 | range: 1..6 | Sustained five-pillar eruption duration in seconds (1.0-6.0, default 2.45). */
  burstDuration?: number;
  /** default: "high" */
  quality?: "high" | "medium" | "low";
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
