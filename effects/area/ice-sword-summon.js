// Ice Sword Summon (area) — live preview: https://00gamedevs.com/en/effects/ice-sword-summon/
// package import: import createVFX from '00gamedevs-vfx/effects/ice-sword-summon';
// standalone copy: npx github:00vchannel/00GameDevs-VFX-Library add ice-sword-summon --dir ./src/vfx
// note: imports shared runtime from ../../runtime/iceSwordSummon.js (use the cli or website for a standalone single file)
/*!
00GameDevs exported assets — original code only
This license applies only to original code delivered by the VFX, Shader and Object copy/download functions. Website UI code, branding, avatars and promotional images are not licensed by this notice. Third-party code retains its own copyright and license.

The MIT License

Copyright (c) 2026 00GameDevs (@00vchannel)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

Third-party dependency: Three.js (including its addons).
Keep the notices supplied with each dependency when distributing your game.
The notice below does not replace any additional notices in imported modules.

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
// 冰劍召喚 / Ice Sword Summon — Three.js
// Position fx.group at the ground target (+Y up). Call fx.update(deltaSeconds) before rendering.
// During loading, optionally await fx.prewarm(renderer,camera,scene) once. Reuse the same cast with fx.reset().
// Pass onImpact({time, radius, position}) to resolve game damage on contact.
// At constant speed, fx.impactTime = impactTime / speed in game seconds. fx.hitRadius = radius * size.
// spikeSize scales each spike. blastRadius sets the visual spread of the rings and both blasts. Neither changes fx.hitRadius.
// holdTime controls the delay until the final blast, which causes no extra hit.
// fx.seek(seconds) and fx.setTime(seconds) use animation seconds without firing hits.
// Call fx.reset() to replay, fx.setOptions(patch) to adjust settings and fx.dispose() to free resources.
import { createIceSwordSummonEffect } from '../../runtime/iceSwordSummon.js';
export const defaultOptions={"size":1,"speed":1,"impactTime":1,"radius":3,"spikeSize":2,"blastRadius":4.8,"holdTime":5,"tilt":15,"glow":1,"density":1,"iceColor":"#52ceff","coreColor":"#e1fcff","deepColor":"#164382","seed":170127};
export default function createVFX(options={}){return createIceSwordSummonEffect({"id":"ice-sword-summon","seed":170127,"lifecycle":{"start":1,"end":2}},{...defaultOptions,...options});}
