export type { EffectCatalogEntry } from './catalog.js';
export { effects, effectIds, categories, schools, loadCounts } from './catalog.js';
export function loadEffect(id: string): Promise<{ default: (options?: Record<string, unknown>) => unknown; defaultOptions: Record<string, unknown> }>;
export function createVFX(id: string, options?: Record<string, unknown>): Promise<unknown>;
