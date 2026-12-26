// Generated TypeScript declarations for 00GameDevs effect:fierce-slash
// Source: https://00gamedevs.com/downloads/effects/fierce-slash.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..3 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: "triple" | Consecutive slash choreography ("triple" = forehand diagonal -> backhand diagonal X-cross -> wide horizontal finisher; "double" = forehand -> backhand; "single" = one heavy cleave). */
  comboMode?: "triple" | "double" | "single";
  /** default: 0.13 | range: 0.05..0.55 | Impact apex timing per strike in visual seconds (0.05-0.55, default 0.13s); stays 1-to-1 synced with onHit() and every cleave sweep. */
  hitTiming?: number;
  /** default: 3.2 | range: 1.5..7 | Base slash reach and damage sector radius in local scene units (1.2-10.0, UI slider 1.5-7.0, default 3.2). */
  hitRange?: number;
  /** default: 240 | range: 110..360 | Visual cleave arc sweep and matching combat hitbox sector angle in degrees (100-360, UI slider 110-360, default 240). */
  hitArcAngle?: number;
  /** default: 1.08 | range: 0.5..1.8 | Overall emissive luminance multiplier across the blade airfoil, outer plasma rim, shards, and ground fissures (0.45-2.0, default 1.08). */
  intensity?: number;
  /** default: 1 | range: 0.45..1.8 | 3D blade bevel thickness and shock-shell vertical arch multiplier (0.4-2.0, default 1.0). */
  bladeVolume?: number;
  /** default: 1 | range: 0.15..1.5 | Density and coverage of the braided crimson cel-lacquer wave and ink-outlined splatter beads (0.0-1.5, default 1.0). */
  splatterDensity?: number;
  /** default: 1.05 | range: 0.2..1.5 | Sumi-e calligraphic ink backbone and outline contrast strength (0.0-1.6, default 1.05). */
  inkContrast?: number;
  /** default: 1 | range: 0..1.6 | Visibility and opacity of the 3D volumetric supersonic shock dome and ground wind-dust curtain (0.0-1.8, default 1.0). */
  windStrength?: number;
  /** default: 1 | range: 0..1.6 | Outer supersonic electric-cyan plasma ionization rim balance (0.0-1.8, default 1.0). */
  cyanBalance?: number;
  /** default: 1 | range: 0..2 | Built-in calibrated Level-2 selective linear glow strength (0.0-2.0, default 1.0); 0 skips offscreen glow passes. */
  glowIntensity?: number;
  /** default: "#ffb42e" | Primary slash color driving the blade body, orbital speed arcs, heated ground cracks, and automatically harmonized white-hot core, ink-flame wake, and splatter beads. */
  colorPrimary?: string;
  /** default: "#24e8ff" | Outer supersonic edge energy color driving the ionization rim wave, Mach shock rings, sparks, and automatically harmonized shock-dome wind mist. */
  colorCyan?: string;
  /** default: 1 | range: 1..3 | Sub-hit count when comboMode is "single" (1-3, default 1). */
  hitCount?: number;
  /** default: 2.6 | range: 0.8..8 | Vertical hitbox height ceiling in local scene units (0.8-8.0, default 2.6). */
  hitHeight?: number;
  /** default: 1 | range: 0.5..1.8 | Radial span multiplier for the cleave reach and synchronized hitbox radius (0.5-1.8, default 1.0). */
  arcSpan?: number;
  /** default: "+z" | Local forward attack axis ("+z" default or "+x"). */
  forwardAxis?: "+z" | "+x";
  /** default: "auto" | Color encoding mode ("auto" outputs sRGB for direct rendering and switches to linear HDR inside fx.render(); "linear" for external HDR bloom composers; "srgb" for direct forward games). */
  outputColorSpace?: "auto" | "linear" | "srgb";
  /** default: "high" */
  quality?: "high" | "medium" | "low" | "auto";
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
  trigger(center?: { x: number; y: number }, direction?: { x: number; y: number } | null): boolean;
  cancel(...args: unknown[]): unknown;
  getHitSchedule(...args: unknown[]): unknown;
  getHitVolume(...args: unknown[]): unknown;
  isPointInRange(...args: unknown[]): unknown;
  setLayerVisible(index: number, visible: boolean): void;
  getLayerNames(...args: unknown[]): unknown;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
