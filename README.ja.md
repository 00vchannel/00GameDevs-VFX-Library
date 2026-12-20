<p align="center">
  <a href="./README.md">English</a> · <a href="./README.zh-TW.md">繁體中文</a> · <a href="./README.zh-CN.md">简体中文</a> · <strong>日本語</strong>
</p>

<p align="center">
  <a href="https://00gamedevs.com/ja/">
    <img src="./assets/hero-montage.gif" alt="00GameDevs 100+ 種類の Three.js コード生成 3D エフェクト" width="100%">
  </a>
</p>

# 00GameDevs Three.js VFX

**100 種類以上のプロシージャル Three.js 3D エフェクト集。** 外部テクスチャ不要・GLB 不要・依存ゼロ。すべて商用利用可能な MIT ライセンスの JavaScript モジュールで、GPU 負荷ランク付きです。

> **[00gamedevs.com で全 100 種類をブラウザ上で試す →](https://00gamedevs.com/ja/)**

[クイックスタート](#クイックスタート) · [収録カテゴリ](#収録カテゴリ) · [全一覧](./docs/CATALOG.md) · [組み込みガイド](./docs/INTEGRATION.md) · [GPU 負荷ランク](#gpu-負荷ランク) · [ライセンス](./LICENSE)

---

## クイックスタート

### 方法 1 — CLI で単体エフェクトをプロジェクトへコピー

```bash
npx 00gamedevs-vfx add fireball --dir ./src/vfx
npx 00gamedevs-vfx list --load low
npx 00gamedevs-vfx search lightning
npx 00gamedevs-vfx info black-hole
```

### 方法 2 — 重複排除済みパッケージをインストール

全 100 エフェクトが共通コアを共有するため、合計サイズ約 6 MB と軽量です（Vite / Rollup / Webpack / esbuild でツリーシェイキング対応）。

```bash
# GitHub から直接インストール（アカウント不要）
npm i github:00vchannel/00GameDevs-VFX-Library

# npm 公開後
npm i 00gamedevs-vfx
```

### Three.js シーンへの組み込み

```js
import * as THREE from 'three';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

const fx = createBlackHole({ size: 1.2, speed: 1.0 });
scene.add(fx.group);

// 既存のアニメーションループ内:
fx.update(deltaSeconds);
renderer.render(scene, camera);

// 終了後の解放:
if (fx.finished) {
  scene.remove(fx.group);
  fx.dispose();
}
```

---

## 収録カテゴリ

現在 **10 カテゴリ・100 種類** の 3D エフェクトを収録しています（継続的に追加中）。

| カテゴリ | 数 | 代表エフェクト |
|---|---|---|
| **投射物** | 10 | [ファイアボール](https://00gamedevs.com/ja/effects/fireball/)、[金刃の雷矢](https://00gamedevs.com/ja/effects/electric-magic-arrow-strike/)、[火炎の魔弾](https://00gamedevs.com/ja/effects/flame-magic-bolt/)、[プラズマダート](https://00gamedevs.com/ja/effects/plasma-bolt/) |
| **ビーム** | 11 | [暗黒死滅光](https://00gamedevs.com/ja/effects/dark-annihilation-beam/)、[光糸ビーム](https://00gamedevs.com/ja/effects/continuous-beam/)、[波紋ビーム](https://00gamedevs.com/ja/effects/pulse-beam/)、[チャージビーム](https://00gamedevs.com/ja/effects/charged-beam/) |
| **範囲エフェクト** | 45 | [精密剣雨](https://00gamedevs.com/ja/effects/precision-sword-rain/)、[黄金の鎖雨](https://00gamedevs.com/ja/effects/golden-chain-rain/)、[闇鎖の魔法陣爆発](https://00gamedevs.com/ja/effects/darkchain-detonation/)、[次元を裂く斬撃](https://00gamedevs.com/ja/effects/dimensional-rend/) |
| **爆発** | 17 | [星辰の爆裂魔法](https://00gamedevs.com/ja/effects/stellar-explosion/)、[花火の開花](https://00gamedevs.com/ja/effects/fireworks-bloom/)、[煙を吹き出す空中爆発](https://00gamedevs.com/ja/effects/billowing-airburst/)、[白熱の大爆発](https://00gamedevs.com/ja/effects/fire-explosion/) |
| **竜巻・渦** | 4 | [木の葉の竜巻](https://00gamedevs.com/ja/effects/wind-vortex/)、[砂塵の竜巻](https://00gamedevs.com/ja/effects/dust-devil/)、[炎の竜巻](https://00gamedevs.com/ja/effects/fire-vortex/)、[魔法陣の渦](https://00gamedevs.com/ja/effects/energy-vortex/) |
| **煙・霧** | 5 | [触れて動く地霧](https://00gamedevs.com/ja/effects/interactive-ground-fog/)、[立ち上る煙](https://00gamedevs.com/ja/effects/smoke-column/)、[地をはう霧](https://00gamedevs.com/ja/effects/ground-fog/)、[噴き上がる蒸気](https://00gamedevs.com/ja/effects/steam-jet/) |
| **防御・シールド** | 4 | [蒼い魔法の盾](https://00gamedevs.com/ja/effects/aegis-weave/)、[氷晶の盾](https://00gamedevs.com/ja/effects/ice-shield-study/)、[水晶の一撃防御](https://00gamedevs.com/ja/effects/prism-parry/)、[水晶の防壁](https://00gamedevs.com/ja/effects/prism-guard/) |
| **ポータル** | 1 | [星紋の門](https://00gamedevs.com/ja/effects/astral-gate/) |
| **環境** | 1 | [風にそよぐ手描きの草原](https://00gamedevs.com/ja/effects/painterly-grass/) |
| **画面効果** | 2 | [インパクトフレーム](https://00gamedevs.com/ja/effects/impact-frame/)、[インパクトフレーム 2](https://00gamedevs.com/ja/effects/impact-frame-2/) |

👉 **[全 100 エフェクトの一覧・負荷ランク・CLI コマンド → docs/CATALOG.md](./docs/CATALOG.md)**

---

## 特長

<p align="center">
  <img src="./assets/showcase-strip.gif" alt="注目 Three.js 3D エフェクト紹介バナー" width="100%">
</p>

- **外部アセット不要**：PNG テクスチャや Blender モデルを使わず、コードとシェーダーのみで描画。
- **リアルタイム調整**：色、サイズ、速度、ディテール、密度、数量、広がりを `fx.setOptions(...)` で調整可能。
- **明確なライフサイクル**：`update(dt)` / `hit()` / `stop()` / `reset()` / `seek()` / `dispose()`。当たり判定やダメージ処理はゲーム側に残ります。
- **特殊連携**：武器軌跡バインド（`attachWeapon`）、地形連動フォグ（`setTerrain`）、コミック調インパクトフレーム（`EffectComposer` Pass）。

---

## GPU 負荷ランク

各エフェクトに透明な GPU 負荷ガイドを付属しています（内訳：正式 3 回 P95 実測 `29` 件、簡易計測 `61` 件、推定・割当 `9` 件、未計測 `1` 件。詳細は [docs/CATALOG.md](./docs/CATALOG.md)）：

- **軽量（Lightweight）**：`58` 件
- **標準（Standard）**：`39` 件
- **高負荷（Higher load）**：`2` 件

`fx.render(renderer, scene, camera)` が必要な一部エフェクトの詳細は [docs/INTEGRATION.md](./docs/INTEGRATION.md) をご覧ください。

---

## ライセンスとリンク

本リポジトリのコードとエフェクトはすべて **[MIT License](./LICENSE)** の下で公開されており、個人・商用ゲーム問わず無料で利用・改変・再配布できます。サードパーティ表記は [NOTICE.md](./NOTICE.md) を参照してください。

- ライブプレビュー：[00gamedevs.com/ja/](https://00gamedevs.com/ja/)（[3D オブジェクト](https://00gamedevs.com/ja/objects/)・[Shader](https://00gamedevs.com/ja/shaders/) も同サイトに掲載）

<p align="center">
  <sub>
    Author: <a href="https://x.com/00GameDevs">@00GameDevs</a> · <a href="https://www.threads.com/@00vchannel">Threads</a> · <a href="https://00gamedevs.com/ja/">00gamedevs.com</a> · <a href="https://00gamedevs.com/llms.txt">Public spec index</a>
  </sub>
</p>
