// Generated TypeScript declarations for 00GameDevs effect:energy-tornado
// Source: https://00gamedevs.com/downloads/effects/energy-tornado.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.3..2.5 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.2..1 | GPU-instanced particle density ratio for comet sparks, obsidian debris chips, star motes, and ground wake dust (0.20-1.00, default 1.00). */
  density?: number;
  /** default: 5 | range: 0.5..15 | Controllable active tornado sustain duration in seconds before the 1.0s rapid dissipation phase (0.50-15.00, default 5.00). */
  sustainDuration?: number;
  /** default: 1.4 | range: 0.55..3.5 | Tornado funnel diameter and spiral ribbon radial width multiplier (0.55-3.50, default 1.40). */
  funnelWidth?: number;
  /** default: 1.5 | range: 0..4.5 | S-curve helical spine sway amplitude across the tornado column (0.00-4.50, default 1.50). */
  swayAmount?: number;
  /** default: 1 | range: 0.25..2.5 | Angular vortex swirl speed multiplier for funnel textures, wind scythes, and ground maelstrom (0.25-2.50, default 1.00). */
  spinSpeed?: number;
  /** default: 2.85 | range: 0.8..6 | Base combat damage radius in local scene units (0.80-6.00, default 2.85), synchronized with the ground maelstrom and containsPoint()/getHitbox(). */
  hitRadius?: number;
  /** default: 1.18 | range: 0.45..1.85 | Overall emissive luminance multiplier across the tornado core, wind ribbons, lightning arcs, and ground swirl (0.45-1.85, default 1.18). */
  intensity?: number;
  /** default: 1.28 | range: 0..1.85 | Dark obsidian-ink storm fin and shadow trough contrast strength anchoring the stylized silhouette (0.00-1.85, default 1.28). */
  inkContrast?: number;
  /** default: 1 | range: 0..2 | Calibrated outer cobalt-violet aura halo intensity around the funnel (0.00-2.00, default 1.00); 0 disables aura sprites. */
  glowIntensity?: number;
  /** default: "#f4feff" | Incandescent white-cyan highlight core color along inner vortex slashes, lightning spines, and peak shear crests. */
  colorCore?: string;
  /** default: "#24ddff" | Primary electric-cyan vortex hue driving the main funnel plasma ribbons, wind scythes, and ground crescent sweeps. */
  colorPrimary?: string;
  /** default: "#1258ff" | Deep cobalt mid-tone vortex body color forming the layered cyclone turbulence between bright crests and dark troughs. */
  colorMid?: string;
  /** default: "#060c20" | Abyssal navy-black ink tone for the depth-split storm fins, funnel void bands, fracture cracks, and tumbling obsidian debris. */
  colorInk?: string;
  /** default: "#7c68ff" | Secondary violet-indigo accent color tinting the outer atmospheric aura halos, star motes, and upper storm crown edges. */
  colorAccent?: string;
  /** default: 0.5 | range: 0.15..1.5 | Act 1 helical texture-eruption startup duration in seconds (0.15-1.50, default 0.50; zero rubber bounce deformation). */
  startupDuration?: number;
  /** default: 1 | range: 0.3..3 | Act 3 rapid dissipation duration in seconds (0.30-3.00, default 1.00). */
  dissolveDuration?: number;
  /** default: false | Keep the tornado spinning indefinitely in sustain until fx.release() or fx.stop() is called. */
  holdSustain?: boolean;
  /** default: 4.75 | range: 1.2..9.5 | Outer vortex suction pull radius in local scene units queried by fx.getPullForce() (1.20-9.50, default 4.75). */
  pullRadius?: number;
  /** default: 6.75 | range: 2.5..14 | Vertical funnel column height in local scene units (2.50-14.00, default 6.75). */
  hitHeight?: number;
  /** default: 0.22 | range: 0..1.2 | Seconds after cast start when combat damage window opens (0.00-1.20, default 0.22). */
  damageStartDelay?: number;
  /** default: 0.18 | range: 0..1.5 | Seconds past sustain end before the combat damage window closes (0.00-1.50, default 0.18). */
  damageEndOffset?: number;
  /** default: 0.5 | range: 0.1..2.5 | Repeating combat damage tick interval in seconds driving onHitTick() and pulse ripples (0.10-2.50, default 0.50). */
  hitInterval?: number;
  /** default: 0 | range: 0..12 | Optional horizontal Boss chase speed toward setTargetPosition() in units/sec (0.00-12.00, default 0.00). */
  moveSpeed?: number;
  /** default: 1 | range: 0..2 | Dynamic aerodynamic column lean strength while moving across the arena (0.00-2.00, default 1.00). */
  leanResponse?: number;
  /** default: true | Automatic camera frustum culling for off-screen tornadoes in Web games (default true). */
  frustumCulled?: boolean;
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
  stop(): void;
  hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;
  release(...args: unknown[]): unknown;
  setPosition(...args: unknown[]): unknown;
  setTargetPosition(...args: unknown[]): unknown;
  setVelocity(...args: unknown[]): unknown;
  setSustainDuration(...args: unknown[]): unknown;
  isDamageActive(...args: unknown[]): unknown;
  getHitbox(...args: unknown[]): unknown;
  containsPoint(...args: unknown[]): unknown;
  getPullForce(...args: unknown[]): unknown;
  getLightIntensity(...args: unknown[]): unknown;
  getLayerNames(...args: unknown[]): unknown;
  setLayerVisible(index: number, visible: boolean): void;
  dispose(): void;
  setOptions(options: Partial<AssetOptions>): void;
  seek(seconds: number): void;
  setTime(seconds: number): void;
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
