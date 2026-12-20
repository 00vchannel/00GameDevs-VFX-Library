// Generated TypeScript declarations for 00GameDevs effect:rainbow-flame
// Source: https://00gamedevs.com/downloads/effects/rainbow-flame.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.25..1 | Decorative stardust, ember, and erupting particle density multiplier (0.25-1.0, default 1.0). */
  density?: number;
  /** default: 8 | range: 3..20 | Total duration in seconds (3.0-20.0, default 8.0); opening ignition and closing 7-color outline dissolve keep their crisp timing. */
  duration?: number;
  /** default: 1 | range: 0..2.2 | Calibrated Level-2 selective linear glow strength (0-2.2, default 1.0); 0 disables offscreen glow passes. */
  glowIntensity?: number;
  /** default: 1.05 | range: 0.45..1.85 | Overall flame, magic circle, and core luminance multiplier (0.45-1.85, default 1.05). */
  intensity?: number;
  /** default: 1.08 | range: 0.2..2 | Flame domain-warped curl turbulence and billowing displacement multiplier (0.2-2.0, default 1.08). */
  turbulence?: number;
  /** default: 1 | range: 0.6..1.45 | Lateral spread multiplier of the outer billowing phoenix flame wings (0.6-1.45, default 1.0). */
  wingSpread?: number;
  /** default: 1.15 | range: 0..2 | Central anamorphic 4-point star and erupting 4-point cross star intensity multiplier (0-2.0, default 1.15). */
  starIntensity?: number;
  /** default: 1.16 | range: 0.5..1.5 | Rainbow pigment chroma saturation multiplier (0.5-1.5, default 1.16). */
  saturation?: number;
  /** default: "#fff2b2" | Incandescent inner heart and 4-point star core highlight color. */
  colorCore?: string;
  /** default: "#ff5c00" | Primary warm molten flame ridge color. */
  colorWarm?: string;
  /** default: "#ff087f" | Mid-tier vibrant magenta flame wing and arcane crest color. */
  colorMagenta?: string;
  /** default: "#0ae69e" | Emerald-cyan marbled flame ribbon and rune ring color. */
  colorEmerald?: string;
  /** default: "#1645ff" | Upper sapphire flame crown and astral aura color. */
  colorCobalt?: string;
  /** default: "#2b0659" | Deep amethyst ink-fold and arcane hearth chalice shadow color. */
  colorVoid?: string;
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
  prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;
}
export default function createVFX(options?: AssetOptions): AssetInstance;
