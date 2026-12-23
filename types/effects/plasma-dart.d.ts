// Generated TypeScript declarations for 00GameDevs effect:plasma-dart
// Source: https://00gamedevs.com/downloads/effects/plasma-dart.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.125..1 | Decorative ballistic electric sparks and drifting ion dust density multiplier (0.125-1.00, default 1.00); main spearhead, lightning arcs, and sky thunderbolt stay intact. */
  density?: number;
  /** default: 1.12 | range: 0.45..1.85 | Overall luminance multiplier across the railgun forge, plasma dart, fractal lightning arcs, and sky thunderbolt detonation (0.45-1.85, default 1.12). */
  intensity?: number;
  /** default: 1.1 | range: 0.35..1.85 | Fractal kink turbulence and jagged electric arc displacement amplitude across charge, flight, and impact lightning (0.35-1.85, default 1.10). */
  arcChaos?: number;
  /** default: 1 | range: 0.4..2 | High-voltage strobe frequency and electric arc restrike flicker tempo multiplier (0.40-2.00, default 1.00). */
  flickerRate?: number;
  /** default: 1.05 | range: 0..1.8 | World-space curved helical plasma stream, forked wake lightning, and ozone trail intensity multiplier (0.00-1.80, default 1.05); 0 hides the flight trail. */
  trailIntensity?: number;
  /** default: 1 | range: 0.5..1.7 | Independent scale multiplier for the impact Lichtenberg ground rupture, EMP cyclone, and forked storm cage without altering flight distance (0.50-1.70, default 1.00). */
  impactScale?: number;
  /** default: 1 | range: 0..2 | Single-pass volumetric optical glow intensity around the muzzle ignition flash, dart corona, and impact starburst (0.00-2.00, default 1.00). */
  glowIntensity?: number;
  /** default: "#f7fdff" | Incandescent white-hot inner lightning core, spearhead spine, and flash center color. */
  colorCore?: string;
  /** default: "#2ae2ff" | Primary electric plasma cyan color across railgun calipers, dart shell, helical streams, and sky thunderbolt. */
  colorPrimary?: string;
  /** default: "#5e2bff" | Mid-tone high-voltage indigo-violet corona bridging the bright cyan arcs and deep ozone body. */
  colorMid?: string;
  /** default: "#0c042b" | Deep shadow indigo tone grounding the solid dart bevels, scorched impact crater, and ozone storm vapor. */
  colorDeep?: string;
  /** default: "#b64cff" | Secondary electric violet accent highlighting forked lightning branches, capacitor fins, and impact shock tendrils. */
  colorAccent?: string;
  /** default: 24 | range: 4..80 | Constant linear projectile travel velocity in units per second (4-80, default 24); zero ease-in or ease-out braking. */
  travelSpeed?: number;
  /** default: 0.38 | range: 0..0.85 | Railgun muzzle anticipation duration in seconds (0-0.85, default 0.38; set 0 for instant cast). */
  chargeDuration?: number;
  /** default: 1.65 | range: 0.35..3 | Post-impact sky thunderbolt and storm-cage clear-out duration in seconds (0.35-3.0, default 1.65). */
  impactDuration?: number;
  /** default: 8.5 | range: 0..14.5 | Overhead orbital sky thunderbolt height on impact (0-14.5, default 8.5; set 0 for indoor/ceiling-safe casts). */
  skyBoltHeight?: number;
  /** default: "linear" | Linear constant-speed flight or monotonically accelerating railgun boost without braking. */
  flightMode?: "linear" | "accelerate";
  /** default: "+x" | Local projectile forward axis (+x library convention or +z Three.js Object3D.lookAt convention). */
  forwardAxis?: "+x" | "+z";
  /** default: false | Hold at full railgun overcharge until fx.launch() is called. */
  holdCharge?: boolean;
  /** default: "ground" | Impact detonation alignment mode: world-up ground crater, hit-surface normal, or mid-air zero-decal burst. */
  impactSurface?: "ground" | "normal" | "air";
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
  stop(): void;
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  launch(...args: unknown[]): unknown;
  aim(...args: unknown[]): unknown;
  setDirection(direction: THREE.Vector3 | [number, number, number], speed?: number): void;
  setProjectileState(...args: unknown[]): unknown;
  setImpactSurface(...args: unknown[]): unknown;
  recycle(...args: unknown[]): unknown;
  getTipWorldPosition(...args: unknown[]): unknown;
  getLightIntensity(...args: unknown[]): unknown;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
