// Generated TypeScript declarations for 00GameDevs effect:grand-flying-slash
// Source: https://00gamedevs.com/downloads/effects/grand-flying-slash.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..3 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..1 | Particle density ratio for splash petals, velocity slivers, directional hit sparks, and finale aura dust (0.25-1.0, default 1.0); hero crescent stays intact. */
  density?: number;
  /** default: "easeOut" | Projectile flight velocity curve: "easeOut" for snappy anime launch-and-glide deceleration (default) or "linear" for constant-velocity gameplay projectiles. */
  flightMode?: "easeOut" | "linear";
  /** default: 4.15 | range: 2..8 | Outer crescent energy wave radius in local scene units (2.0-8.0, default 4.15), synchronized 1-to-1 with isPointInHitbox() and getHitState(). */
  slashRadius?: number;
  /** default: 182 | range: 90..240 | Initial draw-slash crescent arc span in degrees (90-240, default 182) before morphing into the sleek 148-degree flying moon-scythe. */
  arcAngleDeg?: number;
  /** default: 9.2 | range: 0..22 | Forward flight travel distance in local scene units (0-22, default 9.20); set 0 for a stationary close-range cleave. */
  travelDistance?: number;
  /** default: 0.55 | range: 0.2..1.6 | Forward moon-scythe flight duration in seconds at speed 1 (0.20-1.60, default 0.55). */
  flightDuration?: number;
  /** default: -15 | range: -45..45 | Unified roll tilt angle in degrees (-45 to 45, default -15) shared cleanly from draw-slash ignition through flight and dissolution. */
  slashTiltDeg?: number;
  /** default: 1.14 | range: 0.45..1.85 | Overall emissive luminance multiplier across the crescent blade core, swallowtail wake, hit burst, and finale petals (0.45-1.85, default 1.14). */
  intensity?: number;
  /** default: 1.06 | range: 0.3..1.8 | Stylized scalloped energy-wave depth along the crescent blade rim and inner plasma contours (0.30-1.80, default 1.06). */
  scallopDepth?: number;
  /** default: 1 | range: 0..2 | Built-in single-pass calibrated Level-2 analytic glow strength (0.0-2.0, default 1.0); 0 disables the analytic outer glow halos. */
  glowIntensity?: number;
  /** default: "#f8feff" | Incandescent white-hot inner core along the leading razor bevel, iaido ignition star, and piercing cleave flash. */
  colorCore?: string;
  /** default: "#16ecff" | Primary electric-cyan crescent energy hue driving the sculpted blade body, upper calligraphy arc, and shock arcs. */
  colorPrimary?: string;
  /** default: "#1266ff" | Vibrant mid-tone cobalt energy layer bridging the glowing cyan blade edge and deep swallowtail wake. */
  colorMid?: string;
  /** default: "#122c9e" | Deep sapphire wake trough and billowing impact vapor shade anchoring silhouette depth without dark outlines. */
  colorDeep?: string;
  /** default: "#8ef9ff" | Bright luminous highlight tint for the leading wind lip, calligraphy forks, directional hit sparks, and unraveling petals. */
  colorAccent?: string;
  /** default: 0.25 | range: 0.12..0.55 | Inner crescent notch radius ratio during the opening wide draw-slash (0.12-0.55, default 0.25). */
  innerRadiusRatio?: number;
  /** default: 0.09 | range: 0..0.35 | Act 1 left-hip iaido draw anticipation duration in seconds (0-0.35, default 0.09; set 0 for instant cast). */
  chargeDuration?: number;
  /** default: 0.16 | range: 0.06..0.5 | Act 2 wide draw-slash sweep duration in seconds (0.06-0.50, default 0.16). */
  swingDuration?: number;
  /** default: 0.42 | range: 0.12..1.2 | Act 4 sculptural unraveling dissolution duration into petals and aura dust in seconds (0.12-1.20, default 0.42). */
  dissipateDuration?: number;
  /** default: 0.1 | range: 0..1.5 | Combat damage window open time in seconds (0-1.5, default 0.10) queried by getHitState() and isPointInHitbox(). */
  hitWindowStart?: number;
  /** default: 0.84 | range: 0.05..3 | Combat damage window close time in seconds (0.05-3.0, default 0.84). */
  hitWindowEnd?: number;
  /** default: 6 | range: -30..30 | Vertical pitch tilt angle in degrees (-30 to 30, default 6) of the unified floating slash plane. */
  slashPitchDeg?: number;
  /** default: 1.55 | range: 0.2..6 | Floating midair elevation above ground y=0 in local scene units (0.20-6.00, default 1.55). */
  slashHeight?: number;
  /** default: "+z" | Local projectile forward axis ("+z" default or "+x"). */
  forwardAxis?: "+z" | "+x";
  /** default: true | When true (default), triggerImpact() pierces through enemies while spawning hit bursts; when false, the first impact halts flight. */
  pierceMode?: boolean;
  /** default: true | Automatically spawns one deterministic mid-flight showcase piercing burst at impactRatio (default true; set false when driving hits exclusively from host game physics). */
  autoImpact?: boolean;
  /** default: 0.3 | range: 0.05..0.9 | Normalized flight progress ratio (0.05-0.90, default 0.30) for the deterministic showcase piercing hit burst when autoImpact is true. */
  impactRatio?: number;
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
  recycle(...args: unknown[]): unknown;
  stop(): void;
  cancel(...args: unknown[]): unknown;
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  triggerImpact(...args: unknown[]): unknown;
  triggerHitBurst(...args: unknown[]): unknown;
  spawnHitEffect(...args: unknown[]): unknown;
  clearHitBursts(...args: unknown[]): unknown;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  setTime(seconds: number): void;
  getHitState(...args: unknown[]): unknown;
  isPointInHitbox(...args: unknown[]): unknown;
  getLightIntensity(...args: unknown[]): unknown;
  setLayerVisibility(...args: unknown[]): unknown;
  setLayerVisible(index: number, visible: boolean): void;
  getLayerNames(...args: unknown[]): unknown;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  restoreContext(...args: unknown[]): unknown;
  dispose(): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
