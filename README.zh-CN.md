<p align="center">
  <a href="./README.md">English</a> · <a href="./README.zh-TW.md">繁體中文</a> · <strong>简体中文</strong> · <a href="./README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://00gamedevs.com/en/">
    <img src="./assets/hero-montage.gif" alt="00GameDevs 100+ 款 Three.js 纯代码 3D 特效动态合集" width="100%">
  </a>
</p>

# 00GameDevs Three.js 特效库

**超过 100 款纯代码 Three.js 3D 特效。** 零外部贴图、零 GLB 模型、零额外运行时依赖——每款都是独立可商用的 MIT JavaScript 模块，并附 GPU 负载分级参考。

> **[立即在 00gamedevs.com 在线预览全部 100 款特效 →](https://00gamedevs.com/en/)**

[快速上手](#快速上手) · [收录分类](#收录分类) · [完整总表](./docs/CATALOG.md) · [集成手册](./docs/INTEGRATION.md) · [许可协议](#在线预览与开源协议)

---

## 快速上手

### 方式一：一行命令将单款特效复制进项目（CLI）

```bash
npx 00gamedevs-vfx add fireball --dir ./src/vfx
npx 00gamedevs-vfx list --load low
npx 00gamedevs-vfx search lightning
npx 00gamedevs-vfx info black-hole
```

### 方式二：安装完整去重套件

全部 100 款特效共享精简底层核心（总体积约 6 MB，支持 Vite / Rollup / Webpack / esbuild Tree-shaking）：

```bash
# 直接通过 GitHub 安装（免 npm 账号）
npm i github:00vchannel/00GameDevs-VFX-Library

# 或通过 npm 安装（发布后可用）
npm i 00gamedevs-vfx
```

### 7 行代码接入 Three.js 场景

```js
import * as THREE from 'three';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

const fx = createBlackHole({ size: 1.2, speed: 1.0 });
scene.add(fx.group);

// 在既有动画循环中更新：
fx.update(deltaSeconds);
renderer.render(scene, camera);

// 结束后释放资源：
if (fx.finished) {
  scene.remove(fx.group);
  fx.dispose();
}
```

---

## 收录分类

当前共收录 **100 款 3D 特效**，覆盖 **10 大分类**（持续更新中）。点击名称即可在线试玩（官网提供英文 / 繁体中文 / 日文界面）：

| 分类 | 数量 | 代表特效 |
|---|---|---|
| **投射物** | 10 | [Blazing Fireball](https://00gamedevs.com/en/effects/fireball/), [Golden-Bladed Lightning Arrow](https://00gamedevs.com/en/effects/electric-magic-arrow-strike/), [Flame Magic Bolt](https://00gamedevs.com/en/effects/flame-magic-bolt/), [Plasma Dart](https://00gamedevs.com/en/effects/plasma-bolt/) |
| **激光光线** | 11 | [Dark Annihilation Beam](https://00gamedevs.com/en/effects/dark-annihilation-beam/), [Threadwoven Beam](https://00gamedevs.com/en/effects/continuous-beam/), [Ringpulse Ray](https://00gamedevs.com/en/effects/pulse-beam/), [Charged Light Cannon](https://00gamedevs.com/en/effects/charged-beam/) |
| **范围特效** | 45 | [Precision Sword Rain](https://00gamedevs.com/en/effects/precision-sword-rain/), [Golden Chain Rain](https://00gamedevs.com/en/effects/golden-chain-rain/), [Darkchain Sigil Rupture](https://00gamedevs.com/en/effects/darkchain-detonation/), [Rift-Shattering Slashes](https://00gamedevs.com/en/effects/dimensional-rend/) |
| **爆炸** | 17 | [Stellar Explosion Magic](https://00gamedevs.com/en/effects/stellar-explosion/), [Fireworks Bloom](https://00gamedevs.com/en/effects/fireworks-bloom/), [Billowing Airburst](https://00gamedevs.com/en/effects/billowing-airburst/), [White-Hot Fireburst](https://00gamedevs.com/en/effects/fire-explosion/) |
| **龙卷风** | 4 | [Leaf-Swept Vortex](https://00gamedevs.com/en/effects/wind-vortex/), [Sand-Swept Vortex](https://00gamedevs.com/en/effects/dust-devil/), [Flame-Swept Vortex](https://00gamedevs.com/en/effects/fire-vortex/), [Runic Ring Vortex](https://00gamedevs.com/en/effects/energy-vortex/) |
| **烟雾** | 5 | [Interactive Ground Fog](https://00gamedevs.com/en/effects/interactive-ground-fog/), [Billowing Smoke Column](https://00gamedevs.com/en/effects/smoke-column/), [Ground-Hugging Mist](https://00gamedevs.com/en/effects/ground-fog/), [Rising Steam Jet](https://00gamedevs.com/en/effects/steam-jet/) |
| **防御** | 4 | [Aegis Weave](https://00gamedevs.com/en/effects/aegis-weave/), [Crystal Ice Shield](https://00gamedevs.com/en/effects/ice-shield-study/), [Prismatic Crystal Block](https://00gamedevs.com/en/effects/prism-parry/), [Prismatic Crystal Bulwark](https://00gamedevs.com/en/effects/prism-guard/) |
| **传送** | 1 | [Gate of Astral Tracery](https://00gamedevs.com/en/effects/astral-gate/) |
| **环境** | 1 | [Windswept Meadow](https://00gamedevs.com/en/effects/painterly-grass/) |
| **画面效果** | 2 | [Impact Frame](https://00gamedevs.com/en/effects/impact-frame/), [Impact Frame 2](https://00gamedevs.com/en/effects/impact-frame-2/) |

👉 **[查看完整 100 款特效总表、负载分级与 CLI 命令 → docs/CATALOG.md](./docs/CATALOG.md)**

---

## 核心亮点

<p align="center">
  <img src="./assets/showcase-strip.gif" alt="精选 Three.js 3D 特效展示横幅" width="100%">
</p>

- **零外部素材管线**：无需贴图、无需 Blender 模型、无需 CDN 加载，全部由纯 JS 与着色器实时生成。
- **实时参数调节**：支持颜色、尺寸、速度、细节、密度、数量与散布范围实时调整。
- **清晰生命周期接口**：`update(dt)`、`hit()`、`stop()`、`reset()`、`seek()`、`dispose()`，不接管你的伤害、碰撞或主循环。
- **GPU 负载分级**（逐款标明实测／快测／估算状态，详见 [docs/CATALOG.md](./docs/CATALOG.md)）：Lightweight `58` 款 · Standard `39` 款 · Higher load `2` 款 · 待评测 `1` 款。

---

## 在线预览与开源协议

- **在线预览**：[00gamedevs.com/en/](https://00gamedevs.com/en/)（另含免费 [3D 物件](https://00gamedevs.com/en/objects/) 与 [Shader 示例](https://00gamedevs.com/en/shaders/)）。
- **开源协议**：本仓库所有公开代码与特效均采用 **[MIT License](./LICENSE)**，免费商用、修改与再分发。详见 [NOTICE.md](./NOTICE.md)。

<p align="center">
  <sub>
    作者 <a href="https://x.com/00GameDevs">@00GameDevs</a> · <a href="https://www.threads.com/@00vchannel">Threads</a> · <a href="https://00gamedevs.com/en/">00gamedevs.com</a> · <a href="https://00gamedevs.com/llms.txt">公开规格索引</a>
  </sub>
</p>
