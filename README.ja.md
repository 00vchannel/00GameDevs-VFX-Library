<a href="https://00gamedevs.com/ja/"><img src="./assets/hero-montage.gif" alt="00GameDevs 100+ 種類の Three.js プロシージャル 3D エフェクト" width="100%"></a>

# 00gamedevs vfx.

100 種類以上のプロシージャル Three.js 3D エフェクト。すべて小さなコードだけで動きます。PNG テクスチャも GLB モデルも外部依存も不要で、ブラウザ上で調整してそのままゲームに組み込めます。

現在 **107 種類** を 10 カテゴリ別に [`effects/`](./effects/) フォルダへ整理しています。各フォルダを開くとサムネイル一覧が表示されます。

[ギャラリーを開く](https://00gamedevs.com/ja/) · [フォルダから探す](./effects/) · [サムネイル一覧](./docs/CATALOG.md) · [使い方](#使い方) · [表現の幅](#表現の幅) · [仕組み](#仕組み) · [負荷ランク](#負荷ランク) · [ライセンス](./LICENSE)

[English](./README.md) · [繁體中文](./README.zh-TW.md) · [简体中文](./README.zh-CN.md) · 日本語

## 収録内容

| フォルダ | 数 | 例 |
|---|---|---|
| [投射物 (projectiles/)](./effects/projectiles/) | 12 | [ファイアボール](https://00gamedevs.com/ja/effects/fireball/)、[金刃の雷矢](https://00gamedevs.com/ja/effects/electric-magic-arrow-strike/)、[火炎の魔弾](https://00gamedevs.com/ja/effects/flame-magic-bolt/)、[プラズマダート](https://00gamedevs.com/ja/effects/plasma-bolt/) |
| [ビーム (beams/)](./effects/beams/) | 11 | [暗黒死滅光](https://00gamedevs.com/ja/effects/dark-annihilation-beam/)、[光糸ビーム](https://00gamedevs.com/ja/effects/continuous-beam/)、[波紋ビーム](https://00gamedevs.com/ja/effects/pulse-beam/)、[チャージビーム](https://00gamedevs.com/ja/effects/charged-beam/) |
| [範囲エフェクト (area/)](./effects/area/) | 47 | [精密剣雨](https://00gamedevs.com/ja/effects/precision-sword-rain/)、[黄金の鎖雨](https://00gamedevs.com/ja/effects/golden-chain-rain/)、[闇鎖の魔法陣爆発](https://00gamedevs.com/ja/effects/darkchain-detonation/)、[次元を裂く斬撃](https://00gamedevs.com/ja/effects/dimensional-rend/) |
| [爆発 (explosions/)](./effects/explosions/) | 18 | [星辰の爆裂魔法](https://00gamedevs.com/ja/effects/stellar-explosion/)、[花火の開花](https://00gamedevs.com/ja/effects/fireworks-bloom/)、[煙を吹き出す空中爆発](https://00gamedevs.com/ja/effects/billowing-airburst/)、[白熱の大爆発](https://00gamedevs.com/ja/effects/fire-explosion/) |
| [竜巻・渦 (vortices/)](./effects/vortices/) | 5 | [木の葉の竜巻](https://00gamedevs.com/ja/effects/wind-vortex/)、[砂塵の竜巻](https://00gamedevs.com/ja/effects/dust-devil/)、[炎の竜巻](https://00gamedevs.com/ja/effects/fire-vortex/)、[魔法陣の渦](https://00gamedevs.com/ja/effects/energy-vortex/) |
| [煙・霧 (smoke/)](./effects/smoke/) | 5 | [触れて動く地霧](https://00gamedevs.com/ja/effects/interactive-ground-fog/)、[立ち上る煙](https://00gamedevs.com/ja/effects/smoke-column/)、[地をはう霧](https://00gamedevs.com/ja/effects/ground-fog/)、[噴き上がる蒸気](https://00gamedevs.com/ja/effects/steam-jet/) |
| [防御・シールド (shields/)](./effects/shields/) | 5 | [蒼い魔法の盾](https://00gamedevs.com/ja/effects/aegis-weave/)、[氷晶の盾](https://00gamedevs.com/ja/effects/ice-shield-study/)、[水晶の一撃防御](https://00gamedevs.com/ja/effects/prism-parry/)、[水晶の防壁](https://00gamedevs.com/ja/effects/prism-guard/) |
| [ポータル (portals/)](./effects/portals/) | 1 | [星紋の門](https://00gamedevs.com/ja/effects/astral-gate/) |
| [環境 (environment/)](./effects/environment/) | 1 | [風にそよぐ手描きの草原](https://00gamedevs.com/ja/effects/painterly-grass/) |
| [画面効果 (screen/)](./effects/screen/) | 2 | [インパクトフレーム](https://00gamedevs.com/ja/effects/impact-frame/)、[インパクトフレーム 2](https://00gamedevs.com/ja/effects/impact-frame-2/) |

全 107 種類のサムネイル一覧とコマンドは [docs/CATALOG.md](./docs/CATALOG.md) を参照してください。

## 使い方

GitHub から重複排除済みパッケージを直接インストールできます。

```bash
npm i github:00vchannel/00GameDevs-VFX-Library
```

使いたいエフェクトだけをインポートしてシーンに追加します。

```js
import * as THREE from 'three';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

const fx = createBlackHole({ size: 1.2, speed: 1.0 });
scene.add(fx.group);

// 既存のアニメーションループ内で更新:
fx.update(deltaSeconds);
renderer.render(scene, camera);

if (fx.finished) {
  scene.remove(fx.group);
  fx.dispose();
}
```

依存ゼロの CLI で単体 `.js` と `.d.ts` だけをプロジェクトへコピーすることもできます。

```bash
npx github:00vchannel/00GameDevs-VFX-Library add fireball --dir ./src/vfx
npx github:00vchannel/00GameDevs-VFX-Library list --school fire
npx github:00vchannel/00GameDevs-VFX-Library search lightning
npx github:00vchannel/00GameDevs-VFX-Library info black-hole
```

リポジトリをクローン後、`npm run preview` で全 107 種類をオフライン確認できます。

## 表現の幅

<img src="./assets/showcase-strip.gif" alt="Three.js 3D エフェクト紹介バナー" width="100%">

セル調の斬撃や重力レンズの歪みから、立体的な炎や水彩調の花までコードで生成します。武器軌跡は `attachWeapon(mesh, { base, tip })`、地形連動フォグは `setTerrain(heightAt)`、コミック調インパクトフレームは `EffectComposer` に組み込めます。詳細は [docs/INTEGRATION.md](./docs/INTEGRATION.md)。

## 仕組み

- **共通コアで軽量化。** 全 107 種類が `runtime/` 内の 38 個の共通ランタイムを共有するため合計約 6 MB に収まり、Vite や Rollup でツリーシェイキングされます。
- **外部アセット不要。** メッシュ、プロシージャルテクスチャ、GLSL シェーダーを実行時に生成します。
- **リアルタイム調整。** `fx.setOptions(...)` で色、サイズ、速度、ディテール、密度などを変更できます。
- **ゲーム側の制御を尊重。** `update(dt)`、`hit()`、`stop()`、`reset()`、`seek()`、`dispose()` のみを提供し、当たり判定やダメージ処理には介入しません。
- **必要な場合のみ専用描画。** 通常は `renderer.render` のままで動作し、専用グローや屈折を持つ一部エフェクトは `fx.render(renderer, scene, camera)` を呼び出します。

## 負荷ランク

各エフェクトには [docs/CATALOG.md](./docs/CATALOG.md) で簡易推定の相対的な GPU 負荷目安を付けています（実際のフレーム時間は画面占有率や端末性能により変わるため、特にモバイル環境では実機で計測してください）。

- **軽量** — 連続発射や多人数スキル向け
- **標準** — 通常のスキルや爆発演出向け
- **高負荷** — 大技や多層光学歪み向け

## ライセンス

本リポジトリのコードとエフェクトはすべて [MIT ライセンス](./LICENSE) です。個人・商用ゲーム問わず無料で利用・改変・再配布できます。サードパーティ表記は [NOTICE.md](./NOTICE.md) を参照してください。

[00gamedevs.com](https://00gamedevs.com/ja/) · [3D オブジェクト](https://00gamedevs.com/ja/objects/) · [Shader](https://00gamedevs.com/ja/shaders/) · [リクエスト](https://github.com/00vchannel/00GameDevs-VFX-Library/issues/new?template=effect-request.yml) · [@00GameDevs](https://x.com/00GameDevs) · [Threads](https://www.threads.com/@00vchannel) · [llms.txt](https://00gamedevs.com/llms.txt)
