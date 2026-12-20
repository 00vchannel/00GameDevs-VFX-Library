<p align="center">
  <a href="./README.md">English</a> · <strong>繁體中文</strong> · <a href="./README.zh-CN.md">简体中文</a> · <a href="./README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://00gamedevs.com/zh-TW/">
    <img src="./assets/hero-montage.gif" alt="00GameDevs 100+ 款 Three.js 純程式碼 3D 特效動態大合集" width="100%">
  </a>
</p>

# 00GameDevs Three.js 特效庫

**超過 100 款純程式碼 Three.js 3D 特效。** 零外部貼圖、零 GLB 模型、零額外執行期相依——每款都是獨立可商用的 MIT JavaScript 模組，並附 GPU 負載分級參考。

> **[立即在 00gamedevs.com 線上預覽全部 100 款特效 →](https://00gamedevs.com/zh-TW/)**

[快速上手](#快速上手) · [收錄分類](#收錄分類) · [完整總表](./docs/CATALOG.md) · [整合手冊](./docs/INTEGRATION.md) · [GPU 負載分級](#gpu-負載分級) · [授權條款](./LICENSE)

---

## 快速上手

### 方式一：一行指令將單款特效複製進專案（CLI）

直接取得單檔 `.js` 模組與 TypeScript `.d.ts` 型別（免相依，需 Node 22+）：

```bash
npx 00gamedevs-vfx add fireball --dir ./src/vfx
npx 00gamedevs-vfx list --load low
npx 00gamedevs-vfx search lightning
npx 00gamedevs-vfx info black-hole
```

### 方式二：安裝完整去重複套件

全部 100 款特效共用精簡底層核心（總體積約 6 MB，支援 Vite / Rollup / Webpack / esbuild Tree-shaking）：

```bash
# 直接由 GitHub 安裝（免 npm 帳號）
npm i github:00vchannel/00GameDevs-VFX-Library

# 或透過 npm 安裝（發布後可用）
npm i 00gamedevs-vfx
```

### 7 行程式碼接入 Three.js 場景

```js
import * as THREE from 'three';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

const fx = createBlackHole({ size: 1.2, speed: 1.0 });
scene.add(fx.group);

// 在既有動畫迴圈內更新：
fx.update(deltaSeconds);
renderer.render(scene, camera);

// 結束後清理資源：
if (fx.finished) {
  scene.remove(fx.group);
  fx.dispose();
}
```

---

## 收錄分類

目前共收錄 **100 款 3D 特效**，橫跨 **10 大分類**（持續更新中）。點擊名稱即可線上即時試玩：

| 分類 | 數量 | 代表特效 |
|---|---|---|
| **投射物** | 10 | [熾焰火球](https://00gamedevs.com/zh-TW/effects/fireball/)、[金刃雷矢](https://00gamedevs.com/zh-TW/effects/electric-magic-arrow-strike/)、[火焰魔法彈](https://00gamedevs.com/zh-TW/effects/flame-magic-bolt/)、[電漿尖矢](https://00gamedevs.com/zh-TW/effects/plasma-bolt/) |
| **鐳射光線** | 11 | [黑暗死滅光](https://00gamedevs.com/zh-TW/effects/dark-annihilation-beam/)、[繞絲光束](https://00gamedevs.com/zh-TW/effects/continuous-beam/)、[環脈射線](https://00gamedevs.com/zh-TW/effects/pulse-beam/)、[蓄能光炮](https://00gamedevs.com/zh-TW/effects/charged-beam/) |
| **範圍特效** | 45 | [精準劍雨](https://00gamedevs.com/zh-TW/effects/precision-sword-rain/)、[金鏈驟雨](https://00gamedevs.com/zh-TW/effects/golden-chain-rain/)、[闇鏈崩陣](https://00gamedevs.com/zh-TW/effects/darkchain-detonation/)、[裂空碎斬](https://00gamedevs.com/zh-TW/effects/dimensional-rend/) |
| **爆炸** | 17 | [星辰爆裂魔法](https://00gamedevs.com/zh-TW/effects/stellar-explosion/)、[煙花綻放](https://00gamedevs.com/zh-TW/effects/fireworks-bloom/)、[烈焰空爆](https://00gamedevs.com/zh-TW/effects/billowing-airburst/)、[白熱炎爆](https://00gamedevs.com/zh-TW/effects/fire-explosion/) |
| **龍卷風** | 4 | [捲葉風旋](https://00gamedevs.com/zh-TW/effects/wind-vortex/)、[飛砂風旋](https://00gamedevs.com/zh-TW/effects/dust-devil/)、[捲焰風旋](https://00gamedevs.com/zh-TW/effects/fire-vortex/)、[符環渦流](https://00gamedevs.com/zh-TW/effects/energy-vortex/) |
| **煙霧** | 5 | [互動貼地霧](https://00gamedevs.com/zh-TW/effects/interactive-ground-fog/)、[湧升煙柱](https://00gamedevs.com/zh-TW/effects/smoke-column/)、[貼地薄霧](https://00gamedevs.com/zh-TW/effects/ground-fog/)、[沖天汽柱](https://00gamedevs.com/zh-TW/effects/steam-jet/) |
| **防禦** | 4 | [織光護盾](https://00gamedevs.com/zh-TW/effects/aegis-weave/)、[冰晶護盾](https://00gamedevs.com/zh-TW/effects/ice-shield-study/)、[稜晶瞬擋](https://00gamedevs.com/zh-TW/effects/prism-parry/)、[稜晶護壁](https://00gamedevs.com/zh-TW/effects/prism-guard/) |
| **傳送** | 1 | [星紋之門](https://00gamedevs.com/zh-TW/effects/astral-gate/) |
| **環境** | 1 | [風拂草地](https://00gamedevs.com/zh-TW/effects/painterly-grass/) |
| **畫面效果** | 2 | [衝擊幀](https://00gamedevs.com/zh-TW/effects/impact-frame/)、[衝擊幀 2](https://00gamedevs.com/zh-TW/effects/impact-frame-2/) |

👉 **[查看完整 100 款特效總表、負載分級與 CLI 指令 → docs/CATALOG.md](./docs/CATALOG.md)**

---

## 進階特色

<p align="center">
  <img src="./assets/showcase-strip.gif" alt="精選 Three.js 3D 特效展示橫幅" width="100%">
</p>

- **零外部素材管線**：不需找貼圖、不需 Blender 建模、不需外部 CDN，全部以純程式與著色器即時繪製。
- **即時參數調整**：支援配色、尺寸、速度、細節、密度、數量與散布範圍即時調整。
- **乾淨的生命週期介面**：`update(dt)`、`hit()`、`stop()`、`reset()`、`seek()`、`dispose()`，傷害、碰撞與鏡頭震動完全保留給遊戲本身。
- **特殊遊戲整合**：支援武器拖影綁定（`attachWeapon`）、地形互動霧氣（`setTerrain`）與全螢幕漫畫衝擊幀（`EffectComposer` Pass）。

---

## GPU 負載分級

每款特效皆附透明的效能負載參考（[docs/CATALOG.md](./docs/CATALOG.md) 逐款標示來源：`29` 款為 RTX 3090 1080p 三輪正式 P95 實測、`61` 款為快測、`9` 款為估算／指派、`1` 款待評測）：

- **輕量（Lightweight）**：`58` 款 — 適合連續發射、常用招式或多角色同時施放
- **標準（Standard）**：`39` 款 — 適合一般技能、命中爆發與場景演出
- **較高負載（Higher load）**：`2` 款 — 適合大招與多層光學扭曲演出，建議先放一個再依目標裝置調整

部分含專屬發光或折射效果的特效需呼叫 `fx.render(renderer, scene, camera)`，詳見 [docs/INTEGRATION.md](./docs/INTEGRATION.md)。

---

## 線上調參與更多資源

- **互動預覽網站**：支援拖曳時間軸、調整顏色與滑桿、一鍵複製單檔程式 → **[00gamedevs.com/zh-TW/](https://00gamedevs.com/zh-TW/)**
- **同站免費資源**（另行維護於官網）：[3D 物件](https://00gamedevs.com/zh-TW/objects/) 與 [Shader 展示](https://00gamedevs.com/zh-TW/shaders/)。
- **特效許願與問題回報**：歡迎前往 [Issues](https://github.com/00vchannel/00GameDevs-VFX-Library/issues/new/choose) 提出需求！

---

## 授權條款

本倉庫所有公開程式碼與特效皆採 **[MIT License](./LICENSE)**，可免費商用、修改與再散布，不強制署名。第三方聲明與排除範圍請見 [NOTICE.md](./NOTICE.md)（官網介面、品牌與宣傳圖片不在此開源範圍內）。

<p align="center">
  <sub>
    作者 <a href="https://x.com/00GameDevs">@00GameDevs</a> · <a href="https://www.threads.com/@00vchannel">Threads</a> · <a href="https://00gamedevs.com/zh-TW/">00gamedevs.com</a> · <a href="https://00gamedevs.com/llms.txt">公開規格索引</a>
  </sub>
</p>
