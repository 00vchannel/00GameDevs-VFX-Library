// Generated TypeScript declarations for 00GameDevs effect:rainbow-black-hole
// Source: https://00gamedevs.com/downloads/effects/rainbow-black-hole.js
// License: MIT
import type * as THREE from 'three';

export interface AssetOptions {
  /** default: 1 | range: 0.25..2 */
  size?: number;
  /** default: 1 | range: 0.25..2 */
  speed?: number;
  /** default: 1 | range: 0.5..1.8 | Event horizon core and inner photon halo scale multiplier (0.5-1.8, default 1.0). */
  coreScale?: number;
  /** default: 32 | range: -90..90 | Accretion disk and polar jet tilt angle in degrees (-90 to 90, default 32). */
  tiltDeg?: number;
  /** default: 1 | range: 0..2 | Relativistic north/south polar jet, helix, and Mach ring intensity multiplier (0-2.0, default 1.0); 0 hides polar jets. */
  jetIntensity?: number;
  /** default: 1.1 | range: 0..2 | 3D sculpted accretion disk and inward tidal ribbon density/luminance multiplier (0-2.0, default 1.1). */
  ribbonIntensity?: number;
  /** default: 1.2 | range: 0..2 | Photon ring halo, diamond star flare, prism fan, and white-hot burst intensity multiplier (0-2.0, default 1.2). */
  flareIntensity?: number;
  /** default: 1 | range: 0..2 | Act 4 reverse-supernova shockwave, flash, blast lance, and stardust intensity multiplier (0-2.0, default 1.0); 0 gives a quiet collapse. */
  finaleIntensity?: number;
  /** default: 0.95 | range: 0..2 | Localized gravitational lensing radial bend strength (0-2.0, default 0.95); 0 disables the lensing post-pass. */
  warpStrength?: number;
  /** default: 2.25 | range: 1.35..3.5 | Outer gravitational lensing radius as a multiple of the horizon radius (1.35-3.5, default 2.25). */
  warpRadius?: number;
  /** default: 0.45 | range: 0..1.5 | Localized prismatic RGB chromatic dispersion strength inside the gravity well and shockwaves (0-1.5, default 0.45). */
  chromaticStrength?: number;
  /** default: "#ffca28" | Spectrum palette color slot (gold) used for inner photon ring and molten highlights. */
  gold?: string;
  /** default: "#ff5500" | Spectrum palette color slot (orange) used for hot inner accretion bands. */
  orange?: string;
  /** default: "#ff0099" | Spectrum palette color slot (magenta) used for mid accretion swirl, jets, and shockwaves. */
  magenta?: string;
  /** default: "#5c12ff" | Spectrum palette color slot (violet) used for outer gravity shadow and deep plasma accents. */
  violet?: string;
  /** default: "#00e5ff" | Spectrum palette color slot (cyan) used for outer accretion wings, ribbons, and relativistic jets. */
  cyan?: string;
  /** default: "#a2ff00" | Spectrum palette color slot (lime) used for outer prismatic dispersion tips and sparks. */
  lime?: string;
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
