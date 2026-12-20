#!/usr/bin/env node
import {createHash,randomUUID} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

export const DEFAULT_ORIGIN='https://00gamedevs.com';
const VALID_KINDS=new Set(['effect','object','shader']);
const VALID_INTEGRATION_TYPES=new Set(['scene-object','postprocess','scene-renderer']);
const ID_RE=/^[a-z0-9-]+$/;
const CLI_DIR=path.dirname(fileURLToPath(import.meta.url));
const LOCAL_PKG_ROOT=path.resolve(CLI_DIR,'..');

function localCatalogPath(){
 const rootCatalog=path.join(LOCAL_PKG_ROOT,'catalog.json');
 if(existsSync(rootCatalog)&&existsSync(path.join(LOCAL_PKG_ROOT,'effects')))return rootCatalog;
 const legacyCatalog=path.join(LOCAL_PKG_ROOT,'src','catalog.json');
 if(existsSync(legacyCatalog)&&existsSync(path.join(LOCAL_PKG_ROOT,'src','effects')))return legacyCatalog;
 return null;
}

function hasLocalCatalog(){
 return Boolean(localCatalogPath());
}

async function loadLocalCatalog(){
 const p=localCatalogPath();
 if(!p)throw Error('Local catalog not found.');
 const raw=await readFile(p,'utf8');
 return JSON.parse(raw);
}

async function buildLocalSingleFile(id,catalog){
 const effectMeta=catalog?.effects?.find(e=>e.id===id);
 const candidates=[
  effectMeta?.file?path.join(LOCAL_PKG_ROOT,effectMeta.file):null,
  path.join(LOCAL_PKG_ROOT,'src','effects',`${id}.js`),
 ].filter(Boolean);
 const entryPath=candidates.find(p=>existsSync(p));
 if(!entryPath)throw Error(`Unknown local effect "${id}". Run "list" to see available effects.`);
 let entry=await readFile(entryPath,'utf8');
 // Strip browsing-only top banner lines when emitting a self-contained single file
 entry=entry.replace(/^(?:\/\/[^\r\n]*\r?\n){1,5}(?=\/\*!)/,'');
 const coreMatch=entry.match(/^import\s+\{([^}]+)\}\s+from\s+'(?:\.\.\/\.\.\/runtime|\.\.\/core)\/([A-Za-z0-9_-]+)\.js';\r?\n?/m);
 if(!coreMatch)return Buffer.from(entry,'utf8');
 const [,importedNames,coreKey]=coreMatch;
 const coreCandidates=[
  path.join(LOCAL_PKG_ROOT,'runtime',`${coreKey}.js`),
  path.join(LOCAL_PKG_ROOT,'src','core',`${coreKey}.js`),
 ];
 const corePath=coreCandidates.find(p=>existsSync(p));
 if(!corePath)throw Error(`Missing shared runtime module "${coreKey}" for effect "${id}".`);
 const coreSource=await readFile(corePath,'utf8');
 let coreBody=coreSource.replace(/\r?\nexport\s+\{[^}]*\};?\s*$/,'\n');
 if(/import\s+\*\s+as\s+THREE\s+from\s+['"]three['"];?/.test(entry)){
  coreBody=coreBody.replace(/^import\s+\*\s+as\s+THREE\s+from\s+['"]three['"];?\r?\n?/m,'');
 }
 const names=importedNames.split(',').map(s=>s.trim()).filter(Boolean);
 const renamed=names.filter(n=>/\bas\b/.test(n)).map(n=>{
  const [src,dst]=n.split(/\s+as\s+/).map(x=>x.trim());
  return `const ${dst} = ${src};`;
 });
 const inlined=entry.replace(coreMatch[0],coreBody+(renamed.length?renamed.join('\n')+'\n':''));
 return Buffer.from(inlined,'utf8');
}

function usageText(){
 return `00GameDevs Three.js VFX CLI (Node 22+, zero dependencies)

Usage:
  00gamedevs-vfx list [--kind effect|object|shader] [--category <cat>] [--school <school>] [--load low|medium|high|unassessed] [--origin <url>] [--json]
  00gamedevs-vfx search <query> [--kind effect|object|shader] [--category <cat>] [--school <school>] [--load low|medium|high|unassessed] [--origin <url>] [--json]
  00gamedevs-vfx info <id|kind:id> [--origin <url>] [--json]
  00gamedevs-vfx add <id|kind:id> [--dir ./src/vfx] [--source auto|local|remote] [--origin https://00gamedevs.com] [--no-report] [--force]

Examples:
  npx github:00vchannel/00GameDevs-VFX-Library list --school fire
  npx github:00vchannel/00GameDevs-VFX-Library search lightning
  npx github:00vchannel/00GameDevs-VFX-Library info black-hole
  npx github:00vchannel/00GameDevs-VFX-Library add fireball --dir ./src/vfx
`;
}

export function parseArgs(argv){
 const positionals=[];
 const flags={};
 for(let i=0;i<argv.length;i++){
  const arg=argv[i];
  if(arg==='--'){positionals.push(...argv.slice(i+1));break;}
  if(arg.startsWith('--')){
   const eq=arg.indexOf('=');
   if(eq>0){flags[arg.slice(2,eq)]=arg.slice(eq+1);}
   else{
    const key=arg.slice(2);
    if(['json','no-report','force','help'].includes(key)){flags[key]=true;}
    else{
     const next=argv[i+1];
     if(next===undefined||next.startsWith('--'))throw Error(`Missing value for --${key}`);
     flags[key]=next;
     i++;
    }
   }
  }else if(arg==='-h'){
   flags.help=true;
  }else{
   positionals.push(arg);
  }
 }
 return {positionals,flags};
}

function normalizeOrigin(raw){
 const value=raw||process.env.GAMEDEVS_VFX_ORIGIN||DEFAULT_ORIGIN;
 const parsed=new URL(value);
 if(!['http:','https:'].includes(parsed.protocol))throw Error('Origin must use http or https');
 return parsed.origin;
}

async function fetchChecked(url,fetchImpl=fetch,timeoutMs=30000){
 const response=await fetchImpl(url,{signal:AbortSignal.timeout(timeoutMs)});
 if(!response.ok)throw Error(`HTTP ${response.status} fetching ${url}`);
 return response;
}

export function filterIndexAssets(index,{kind,category,school,load,query}={}){
 const defaults=index.defaults??{};
 const defaultLoad=defaults.loadLevel??'unassessed';
 const defaultType=defaults.integrationType??'scene-object';
 const defaultHook=Boolean(defaults.requiredRenderHook);
 const schoolTerm=school?String(school).trim().toLocaleLowerCase():'';
 const terms=String(query??'').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
 const rows=[];
 for(const item of index.assets??[]){
  const loadLevel=item.loadLevel??defaultLoad;
  const integrationType=item.integrationType??defaultType;
  const requiredRenderHook=item.requiredRenderHook??defaultHook;
  if(kind&&item.kind!==kind)continue;
  if(category&&item.category!==category)continue;
  if(schoolTerm&&!(item.schools??[]).some(s=>String(s).toLocaleLowerCase()===schoolTerm))continue;
  if(load&&loadLevel!==load)continue;
  const enriched={...item,loadLevel,integrationType,requiredRenderHook};
  if(terms.length){
   const haystack=[
    `${item.kind}:${item.id}`,
    item.id,
    item.name?.en,
    item.name?.zh,
    item.name?.ja,
    item.summary,
    item.category,
    ...(item.schools??[]),
   ].filter(Boolean).join(' ').toLocaleLowerCase();
   if(!terms.every(term=>haystack.includes(term)))continue;
   const exactScore=(item.id===terms.join('-')?4:0)+(item.id.includes(terms[0])?2:0)+((item.name?.en??'').toLocaleLowerCase().includes(terms[0])?1:0);
   rows.push({item:enriched,score:exactScore});
  }else{
   rows.push({item:enriched,score:0});
  }
 }
 if(terms.length)rows.sort((a,b)=>b.score-a.score);
 return rows.map(r=>r.item);
}

function formatTable(items){
 if(!items.length)return 'No matching assets found.';
 const headers=['TARGET','CATEGORY','LOAD','TYPE','SIZE','NAME'];
 const rows=items.map(a=>[
  `${a.kind}:${a.id}`,
  a.category??'-',
  a.loadLevel,
  a.requiredRenderHook?`${a.integrationType}*`:a.integrationType,
  `${Math.max(1,Math.round((a.bytes??0)/1024))} KB`,
  a.name?.en??a.id,
 ]);
 const widths=headers.map((h,i)=>Math.max(h.length,...rows.map(r=>r[i].length)));
 const line=cols=>cols.map((c,i)=>i===cols.length-1?c:c.padEnd(widths[i])).join('  ');
 const note=items.some(a=>a.requiredRenderHook)?'\n* Requires calling fx.render(renderer, scene, camera) in place of renderer.render':'';
 return [line(headers),line(widths.map(w=>'-'.repeat(w))),...rows.map(line)].join('\n')+note;
}

function paramTsType(param){
 if(!param||typeof param!=='object')return 'unknown';
 if(Array.isArray(param.enum)&&param.enum.length)return param.enum.map(v=>JSON.stringify(v)).join(' | ');
 if(param.type==='boolean')return 'boolean';
 if(param.type==='color'||param.type==='string')return 'string';
 if(param.type==='array')return 'Array<Record<string, unknown>>';
 return 'number';
}

const METHOD_SIGNATURES={
 update:'update(deltaSeconds: number, camera?: THREE.Camera): void;',
 render:'render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void;',
 setOptions:'setOptions(options: Partial<AssetOptions>): void;',
 reset:'reset(options?: Record<string, unknown>): void;',
 stop:'stop(): void;',
 hit:'hit(worldPoint?: THREE.Vector3 | [number, number, number], worldNormal?: THREE.Vector3 | [number, number, number]): void;',
 dispose:'dispose(): void;',
 seek:'seek(seconds: number): void;',
 setTime:'setTime(seconds: number): void;',
 setDirection:'setDirection(direction: THREE.Vector3 | [number, number, number], speed?: number): void;',
 setEndpoints:'setEndpoints(start: THREE.Vector3 | [number, number, number], end: THREE.Vector3 | [number, number, number], normal?: THREE.Vector3 | [number, number, number]): void;',
 setEmitter:'setEmitter(position: THREE.Vector3 | [number, number, number]): void;',
 setTarget:'setTarget(position: THREE.Vector3 | [number, number, number]): void;',
 setAim:'setAim(targetWorld: THREE.Vector3 | { x: number; y: number; z: number }): void;',
 attachWeapon:'attachWeapon(weapon: THREE.Object3D, points: { base: THREE.Vector3 | [number, number, number]; tip: THREE.Vector3 | [number, number, number] }): void;',
 detachWeapon:'detachWeapon(): void;',
 setProgress:'setProgress(progress: number): void;',
 setCamera:'setCamera(camera: THREE.Camera): void;',
 setCameraPosition:'setCameraPosition(worldPosition: THREE.Vector3 | [number, number, number]): void;',
 setObject:'setObject(model: THREE.Object3D | null, options?: { height?: number; rotation?: [number, number, number] }): THREE.Object3D | null;',
 setSweepPath:'setSweepPath(start: THREE.Vector3, end: THREE.Vector3): void;',
 setLayer:'setLayer(index?: number): void;',
 setLayerVisible:'setLayerVisible(index: number, visible: boolean): void;',
 prepare:'prepare(renderer: THREE.WebGLRenderer): void;',
 prepareRender:'prepareRender(camera: THREE.Camera): void;',
 prewarm:'prewarm(renderer: THREE.WebGLRenderer, camera: THREE.Camera, scene?: THREE.Scene): void | boolean | Promise<void | boolean>;',
 shatterNow:'shatterNow(): void;',
 rerollDebris:'rerollDebris(): void;',
 blast:'blast(position: THREE.Vector3 | [number, number, number], direction: THREE.Vector3 | [number, number, number]): void;',
 stir:'stir(position: THREE.Vector3 | [number, number, number], velocity: THREE.Vector3 | [number, number, number], gain?: number): void;',
 setObstacle:'setObstacle(position: THREE.Vector3 | [number, number, number], velocity: THREE.Vector3 | [number, number, number]): void;',
 setTerrain:'setTerrain(heightAt: (x: number, z: number) => number): void;',
 setAnimation:'setAnimation(name: string, options?: { fade?: number }): void;',
 getAnimations:'getAnimations(): string[];',
 getAnimationEvents:'getAnimationEvents(): Array<{ time: number; name: string }>;',
 onAnimationEvent:'onAnimationEvent(listener: (event: { name: string; time?: number }, spawn?: unknown) => void): () => void;',
 getFireballSpawnTransform:'getFireballSpawnTransform(): { position: THREE.Vector3; direction: THREE.Vector3 };',
 getSpawnTransform:'getSpawnTransform(socketName?: string): { position: THREE.Vector3; direction: THREE.Vector3 };',
 setQuality:'setQuality(quality: string): void;',
 fire:'fire(options?: { pointId?: string; target?: THREE.Vector3 | [number, number, number] }): void;',
 stopFire:'stopFire(): void;',
 trigger:'trigger(center?: { x: number; y: number }, direction?: { x: number; y: number } | null): boolean;',
 setCenter:'setCenter(center: { x: number; y: number }): void;',
 setSubjects:'setSubjects(scene: THREE.Scene | null, camera?: THREE.Camera, subjects?: THREE.Object3D[]): void;',
 setSubjectMask:'setSubjectMask(texture: THREE.Texture | null): void;',
 setSize:'setSize(width: number, height: number): void;',
 resize:'resize(width: number, height: number): void;',
};

export function generateTypeDeclarations(spec){
 const integration=spec.integration??{};
 const type=integration.type??'scene-object';
 const params=spec.parameters??{};
 const lines=[
  `// Generated TypeScript declarations for 00GameDevs ${spec.kind}:${spec.id}`,
  `// Source: ${spec.origin??DEFAULT_ORIGIN}${spec.download?.url??''}`,
  `// License: ${spec.license??'MIT'}`,
  `import type * as THREE from 'three';`,
 ];
 if(type==='postprocess')lines.push(`import type { Pass } from 'three/addons/postprocessing/Pass.js';`);
 lines.push('');
 lines.push('export interface AssetOptions {');
 for(const [key,param] of Object.entries(params)){
  const notes=[];
  if(param?.default!==undefined)notes.push(`default: ${JSON.stringify(param.default)}`);
  if(param?.min!==undefined&&param?.max!==undefined)notes.push(`range: ${param.min}..${param.max}`);
  if(param?.meaning)notes.push(param.meaning);
  if(notes.length)lines.push(`  /** ${notes.join(' | ')} */`);
  lines.push(`  ${/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)?key:JSON.stringify(key)}?: ${paramTsType(param)};`);
 }
 lines.push('}');
 lines.push('');
 lines.push('export const defaultOptions: AssetOptions;');
 lines.push('');

 if(type==='scene-renderer'){
  lines.push('export interface SceneRendererPipeline {');
  lines.push('  resize(width: number, height: number): void;');
  lines.push('  render(): void;');
  lines.push('  setOptions(options: Partial<AssetOptions>): void;');
  lines.push('  dispose(): void;');
  lines.push('}');
  lines.push('export function createWebPixelToonMaterial(colorHex: string, shadowHex: string, rimHex: string): THREE.ShaderMaterial;');
  lines.push('export function createWebPixelOutlinePipeline(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, options?: AssetOptions): SceneRendererPipeline;');
  lines.push('export default function createDemo(options?: AssetOptions): unknown;');
  return lines.join('\n')+'\n';
 }

 if(type==='postprocess'){
  lines.push('export interface ImpactFramePassInstance extends Pass {');
  lines.push('  readonly active: boolean;');
  lines.push('  readonly elapsed: number;');
  lines.push('  readonly duration: number;');
  lines.push('  readonly settings: AssetOptions;');
  for(const method of integration.methods??[]){
   if(method==='render')continue;
   lines.push(`  ${METHOD_SIGNATURES[method]??`${method}(...args: unknown[]): unknown;`}`);
  }
  lines.push('}');
  lines.push('export default function createImpactFramePass(options?: AssetOptions): ImpactFramePassInstance;');
  return lines.join('\n')+'\n';
 }

 lines.push('export interface AssetInstance {');
 lines.push('  readonly group: THREE.Group;');
 lines.push('  readonly settings: AssetOptions;');
 if(spec.kind==='effect'){
  lines.push('  readonly elapsed: number;');
  lines.push('  readonly phase: string;');
  lines.push('  readonly finished: boolean;');
  if(integration.duration!==undefined)lines.push('  readonly duration: number;');
  if(integration.lifecycle)lines.push('  readonly lifecycle: { start?: number; end?: number; hitEnd?: number };');
 }
 if(spec.kind==='object'){
  if(integration.firePoints)lines.push('  readonly firePoints: THREE.Object3D[];');
  if(integration.animations?.length){
   lines.push('  readonly sockets: Record<string, THREE.Object3D>;');
   lines.push('  readonly currentAnimation: string;');
   lines.push('  readonly cycleDuration: number;');
  }
 }
 for(const method of integration.methods??[]){
  lines.push(`  ${METHOD_SIGNATURES[method]??`${method}(...args: unknown[]): unknown;`}`);
 }
 lines.push('}');
 if(spec.kind==='object'){
  lines.push('export function createGameObject(options?: AssetOptions): AssetInstance;');
  lines.push('export default createGameObject;');
 }else{
  lines.push('export default function createVFX(options?: AssetOptions): AssetInstance;');
 }
 return lines.join('\n')+'\n';
}

function parseTarget(positionals){
 if(!positionals.length)throw Error('Expected target <id> or <kind>:<id> (e.g. fireball or effect:fireball)');
 const first=positionals[0];
 let kind,id;
 if(first.includes(':')){
  const parts=first.split(':');
  if(parts.length!==2)throw Error(`Invalid target "${first}". Expected <kind>:<id>.`);
  [kind,id]=parts;
 }else if(positionals.length===1&&ID_RE.test(first)){
  kind='effect';
  id=first;
 }else{
  [kind,id]=positionals;
 }
 if(!VALID_KINDS.has(kind)||!ID_RE.test(id??'')){
  throw Error(`Invalid target "${positionals.join(' ')}". Expected <id> or effect|object|shader:<id>.`);
 }
 return {kind,id};
}

function formatInfo(spec){
 const addons=spec.dependencies?.addons??[];
 const load=spec.load?.level??spec.loadLevel??'unassessed';
 const lines=[
  `${spec.name?.en??spec.id} (${spec.kind}:${spec.id})`,
  spec.description?.en?`  Summary:  ${spec.description.en}`:null,
  `  Category: ${spec.category??'-'}${(spec.schools?.length)?` | Schools: ${spec.schools.join(', ')}`:''}`,
  `  Load:     ${load}${spec.load?.status==='measured'?` (measured desktop P95)`:''}`,
  `  Type:     ${spec.integration?.type??'scene-object'}${spec.integration?.requiredRenderHook?' (requires fx.render)':''}`,
  `  Deps:     three@${spec.dependencies?.three??'0.187.0'}${addons.length?` + ${addons.join(', ')}`:''}`,
  spec.pageUrls?.en?`  Preview:  ${spec.pageUrls.en}`:null,
 ].filter(Boolean);
 const paramKeys=Object.keys(spec.parameters??{});
 if(paramKeys.length){
  lines.push('  Options:  '+paramKeys.join(', '));
 }
 if(spec.minimalSnippet){
  lines.push('','Minimal Three.js integration:','',spec.minimalSnippet);
 }
 return lines.join('\n');
}

async function reportUsage(origin,{kind,id},fetchImpl){
 const event={kind,id,eventId:randomUUID()};
 for(let attempt=0;attempt<3;attempt++){
  try{
   const res=await fetchImpl(new URL('/api/agent-usage',origin),{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(event),
    signal:AbortSignal.timeout(4000),
   });
   if(res.ok)return {reported:true,eventId:event.eventId};
   if(res.status<500||res.status===429)return {reported:false,status:res.status,eventId:event.eventId};
  }catch{}
  if(attempt<2)await new Promise(resolve=>setTimeout(resolve,500));
 }
 return {reported:false,eventId:event.eventId};
}

export async function runCli(argv,{fetchImpl=fetch,stdout=s=>process.stdout.write(s+'\n')}={}){
 const {positionals,flags}=parseArgs(argv);
 const command=positionals[0];
 if(!command||flags.help||command==='help'){
  stdout(usageText());
  return {command:'help'};
 }
 const origin=normalizeOrigin(flags.origin);
 const sourceMode=flags.source??'auto';
 if(!['auto','local','remote'].includes(sourceMode))throw Error(`Invalid --source "${sourceMode}". Expected auto, local, or remote.`);
 const useLocalForIndex=!flags.origin&&sourceMode!=='remote'&&(!flags.kind||flags.kind==='effect')&&hasLocalCatalog();

 if(command==='list'||command==='search'){
  const query=command==='search'?positionals.slice(1).join(' ').trim():undefined;
  if(command==='search'&&!query)throw Error('Expected search query: search <query>');
  if(flags.kind&&!VALID_KINDS.has(flags.kind))throw Error(`Invalid --kind "${flags.kind}". Expected effect, object, or shader.`);
  const index=useLocalForIndex
   ?await loadLocalCatalog()
   :await(await fetchChecked(new URL('/ai/index.json',origin),fetchImpl)).json();
  if(index.schemaVersion!==2)throw Error('Unsupported index schemaVersion; expected 2');
  const results=filterIndexAssets(index,{kind:flags.kind,category:flags.category,school:flags.school,load:flags.load,query});
  stdout(flags.json?JSON.stringify(results,null,2):formatTable(results));
  return {command,results};
 }

 if(command==='info'){
  const {kind,id}=parseTarget(positionals.slice(1));
  const useLocal=!flags.origin&&sourceMode!=='remote'&&kind==='effect'&&hasLocalCatalog();
  let spec;
  if(useLocal){
   const catalog=await loadLocalCatalog();
   spec=catalog.specs?.[id];
   if(!spec)throw Error(`Unknown local effect "${id}".`);
  }else{
   spec=await(await fetchChecked(new URL(`/ai/assets/${kind}/${id}.json`,origin),fetchImpl)).json();
  }
  stdout(flags.json?JSON.stringify(spec,null,2):formatInfo(spec));
  return {command,spec};
 }

 if(command==='add'){
  const {kind,id}=parseTarget(positionals.slice(1));
  const dir=path.resolve(flags.dir??'./src/vfx');
  const writeFlag=flags.force?'w':'wx';
  const useLocal=(sourceMode==='local'||(sourceMode==='auto'&&!flags.origin))&&kind==='effect'&&hasLocalCatalog();
  if(sourceMode==='local'&&!useLocal)throw Error('Local package source is unavailable for this target; omit --source or use --source remote.');
  let spec,bytes,actualSha;
  if(useLocal){
   const catalog=await loadLocalCatalog();
   spec=catalog.specs?.[id];
   if(!spec)throw Error(`Unknown local effect "${id}". Run "list" to see available effects.`);
   if(!VALID_INTEGRATION_TYPES.has(spec.integration?.type))throw Error(`Unsupported integration type "${spec.integration?.type}"; nothing installed`);
   bytes=await buildLocalSingleFile(id,catalog);
   actualSha=createHash('sha256').update(bytes).digest('hex');
  }else{
   for(let attempt=0;attempt<2;attempt++){
    spec=await(await fetchChecked(new URL(`/ai/assets/${kind}/${id}.json`,origin),fetchImpl)).json();
    if(spec.schemaVersion!==2)throw Error('Unsupported asset spec schemaVersion; expected 2');
    if(spec.kind!==kind||spec.id!==id)throw Error(`Spec mismatch: expected ${kind}:${id}, got ${spec.kind}:${spec.id}`);
    if(!VALID_INTEGRATION_TYPES.has(spec.integration?.type))throw Error(`Unsupported integration type "${spec.integration?.type}"; nothing installed`);
    const downloadUrl=new URL(spec.download?.url??'',origin);
    if(downloadUrl.origin!==origin)throw Error('Unexpected download origin; nothing installed');
    bytes=Buffer.from(await(await fetchChecked(downloadUrl,fetchImpl)).arrayBuffer());
    actualSha=createHash('sha256').update(bytes).digest('hex');
    if(actualSha===spec.download.sha256)break;
    bytes=undefined;
   }
   if(!bytes)throw Error('SHA-256 checksum mismatch after refreshing spec; nothing installed');
  }

  await mkdir(dir,{recursive:true});
  const baseName=`${kind}-${id}`;
  const jsPath=path.join(dir,`${baseName}.js`);
  const dtsPath=path.join(dir,`${baseName}.d.ts`);
  const metaPath=path.join(dir,`${baseName}.js.metadata.json`);
  const dtsContent=generateTypeDeclarations(spec);
  const metadata={
   kind,
   id,
   origin,
   source:useLocal?'local-package':'remote-verified',
   schemaVersion:spec.schemaVersion,
   integrationType:spec.integration.type,
   contentVersion:spec.contentVersion,
   sha256:actualSha,
   bytes:bytes.length,
   dependencies:spec.dependencies,
   license:spec.license??'MIT',
  };
  await writeFile(jsPath,bytes,{flag:writeFlag});
  await writeFile(dtsPath,dtsContent,{flag:writeFlag});
  await writeFile(metaPath,JSON.stringify(metadata,null,2)+'\n',{flag:writeFlag});

  const usageResult=flags['no-report']?{reported:false,skipped:true}:await reportUsage(origin,{kind,id},fetchImpl);
  const addons=spec.dependencies?.addons??[];
  const lines=[
   `Installed ${kind}:${id} (${bytes.length} bytes, ${useLocal?'bundled MIT source':'SHA-256 verified'})`,
   `  Module:   ${jsPath}`,
   `  Types:    ${dtsPath}`,
   `  Metadata: ${metaPath}`,
   `  Deps:     three@${spec.dependencies?.three??'0.187.0'}${addons.length?` + ${addons.join(', ')}`:''}`,
   `  Usage:    ${usageResult.skipped?'skipped (--no-report)':usageResult.reported?'reported':'not reported (best-effort)'}`,
  ];
  if(spec.minimalSnippet){
   lines.push('','Minimal Three.js integration:','',spec.minimalSnippet);
  }
  stdout(lines.join('\n'));
  return {command:'add',jsPath,dtsPath,metaPath,sha256:actualSha,usageReported:usageResult.reported,spec};
 }

 throw Error(`Unknown command "${command}". Run with --help for usage.`);
}

if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 runCli(process.argv.slice(2)).catch(error=>{
  process.stderr.write(`Error: ${error.message}\n`);
  process.exit(1);
 });
}
