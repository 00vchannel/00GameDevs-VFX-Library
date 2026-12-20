export interface EffectCatalogEntry {
  id: string;
  folder: string;
  file: string;
  catalogNumber: number;
  name: { en: string; zh: string; ja: string };
  category: string;
  schools: string[];
  loadLevel: 'low' | 'medium' | 'high' | 'unassessed';
  loadStatus: string;
  scoreMs: number | null;
  integrationType: 'scene-object' | 'postprocess';
  requiredRenderHook: boolean;
  hasAttachWeapon: boolean;
  runtimeModule: string;
  addons: string[];
  updatedDate: string | null;
  pageUrls: { en: string; zh: string; ja: string };
}
export const categories: Array<{ id: string; folder: string; name: string; en: string }>;
export const schools: Array<{ id: string; name: string; en: string; english?: string }>;
export const effects: EffectCatalogEntry[];
export const loadCounts: { low: number; medium: number; high: number; unassessed: number };
export const effectIds: string[];
