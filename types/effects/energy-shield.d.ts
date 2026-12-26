// Generated TypeScript declarations for 00GameDevs effect:energy-shield
// Source: https://00gamedevs.com/downloads/effects/energy-shield.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.125..1 | Decorative shatter crystal splinters and energy sparks density multiplier (0.125-1.00, default 1.00); main hex dome stays intact. */
  density?: number;
  /** default: 5 | range: 0.5..15 | Active shield sustain duration in seconds before ending lightning overload and shatter (0.50-15.00, default 5.00). */
  sustainDuration?: number;
  /** default: 1.12 | range: 0.45..1.85 | Overall luminance multiplier across the geodesic hex armor, Fresnel shell, ending lightning, and shatter splinters (0.45-1.85, default 1.12). */
  intensity?: number;
  /** default: 1 | range: 0..2 | Calibrated outer corona halo and Fresnel rim glow strength (0.00-2.00, default 1.00); 0 disables the outer halo. */
  glowIntensity?: number;
  /** default: 1.15 | range: 0..2 | Ending-only relentless high-frequency forked lightning arc intensity during pre-shatter and shatter (0.00-2.00, default 1.15). */
  lightningIntensity?: number;
  /** default: 1 | range: 0.4..2.2 | Stepped ending lightning re-routing and strobe flicker tempo multiplier (0.40-2.20, default 1.00). */
  lightningFlickerRate?: number;
  /** default: 1 | range: 0..2 | Dynamic magnetic-levitation micro-drift amplitude for hex armor tiles and floating rim plates during sustain (0.00-2.00, default 1.00). */
  tileDriftAmp?: number;
  /** default: 1 | range: 0..1 | Dual-tone sapphire-to-rose-violet Fresnel rim blend factor (0.00-1.00, default 1.00); 0 gives a monochrome primary shield. */
  rimBlend?: number;
  /** default: 1 | range: 0.4..2 | Outward shatter velocity and scatter reach multiplier for hex tiles, jewel splinters, and sparks (0.40-2.00, default 1.00). */
  shatterForce?: number;
  /** default: 1 | range: 0..1 | Gameplay shield HP integrity ratio (0.00-1.00, default 1.00); lower values reveal glowing stress faults and overload tremor. */
  integrity?: number;
  /** default: "#fff2e8" | Incandescent highlight core color for flash spikes, lightning spines, and hot bevel edges. */
  colorCore?: string;
  /** default: "#2478ff" | Primary translucent sapphire glass body color across the hexagonal armor shell. */
  colorPrimary?: string;
  /** default: "#68eeff" | Crisp inner hexagonal grid wireframe, node glint, and electric arc cyan color. */
  colorGrid?: string;
  /** default: "#9a5eff" | Mid-angle vibrant orchid-violet Fresnel transition bridging the sapphire core and warm silhouette rim. */
  colorMid?: string;
  /** default: "#ff8db4" | Grazing silhouette rose-peach Fresnel rim, outer floating plates, and shatter crack tint. */
  colorRim?: string;
  /** default: 2.2 | range: 0.5..10 | Base gameplay shield sphere radius at size=1 in local scene units (0.5-10, default 2.2). */
  radius?: number;
  /** default: 2.45 | range: 0..10 | Local Y elevation above ground plane at size=1 (0-10, default 2.45; set 0 when attaching directly to a character torso). */
  centerY?: number;
  /** default: 1.75 | range: 1..3.5 | Shatter AoE blast radius multiplier relative to shield radius (1.0-3.5, default 1.75). */
  shatterRangeMult?: number;
  /** default: 0.5 | range: 0.05..3 | Act 1 bottom-to-top hex dome deployment duration in seconds (0.05-3.0, default 0.50). */
  startDuration?: number;
  /** default: 1 | range: 0.15..4 | Act 3 rapid lightning-breakdown and shatter burst duration in seconds (0.15-4.0, default 1.00). */
  shatterDuration?: number;
  /** default: 0.72 | range: 0..1 | Fraction of startDuration when gameplay barrier protection activates (0-1, default 0.72). */
  deployActiveRatio?: number;
  /** default: 0.06 | range: 0..4 | Seconds after shatter onset when AoE shatter damage/knockback window triggers (default 0.06). */
  shatterDamageDelay?: number;
  /** default: false | Keep the shield active indefinitely until fx.shatter() or fx.release()/fx.stop() is called. */
  infiniteSustain?: boolean;
  /** default: 1 | range: 0..3 | Sustain hex-tile magnetic-levitation oscillation tempo multiplier (0-3.0, default 1.0). */
  tileDriftSpeed?: number;
  /** default: true | Render the dappled hexagonal ground caustic projection beneath the floating shield. */
  showGroundCaustic?: boolean;
  /** default: true | Automatic camera frustum culling for off-screen shields in Web games (default true). */
  frustumCulled?: boolean;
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
  triggerHit(...args: unknown[]): unknown;
  shatter(...args: unknown[]): unknown;
  release(...args: unknown[]): unknown;
  setHealthRatio(...args: unknown[]): unknown;
  recycle(...args: unknown[]): unknown;
  getHitboxInfo(...args: unknown[]): unknown;
  containsPoint(...args: unknown[]): unknown;
  isInShatterRange(...args: unknown[]): unknown;
  getLightIntensity(...args: unknown[]): unknown;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
