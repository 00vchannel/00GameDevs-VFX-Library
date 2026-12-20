# catalog. (100 effects)

every effect is a standalone procedural three.js module under the mit license. no png textures, no glb models, no runtime dependencies. click any name to preview and tweak live on [00gamedevs.com](https://00gamedevs.com/en/).

copy one into your project: `npx 00gamedevs-vfx add <id>` · inspect options and hooks: `npx 00gamedevs-vfx info <id>`

load key: `low` / `medium` / `high` / `unassessed` · `(p95)` 3-run desktop rtx 3090 1080p p95 benchmark · `(quick)` quick-measured · `(est.)` estimated or assigned · `*` call `fx.render(renderer, scene, camera)` in place of `renderer.render`.

## projectiles. (10)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 01 | [Blazing Fireball](https://00gamedevs.com/en/effects/fireball/) | `fireball` | medium (quick) | `fx.render`* | `npx 00gamedevs-vfx add fireball` |
| 02 | [Plasma Dart](https://00gamedevs.com/en/effects/plasma-bolt/) | `plasma-bolt` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add plasma-bolt` |
| 03 | [Frostcrystal Dart](https://00gamedevs.com/en/effects/ice-shard/) | `ice-shard` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add ice-shard` |
| 04 | [Runic Crystal Missiles](https://00gamedevs.com/en/effects/arcane-missile/) | `arcane-missile` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add arcane-missile` |
| 26 | [Crystal-Toothed Ice Wheel](https://00gamedevs.com/en/effects/frost-wheel/) | `frost-wheel` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add frost-wheel` |
| 32 | [Afterimage Glaive](https://00gamedevs.com/en/effects/shadow-glaive/) | `shadow-glaive` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add shadow-glaive` |
| 36 | [Spiraling Wind Spear](https://00gamedevs.com/en/effects/spiral-gale/) | `spiral-gale` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add spiral-gale` |
| 54 | [Golden-Bladed Lightning Arrow](https://00gamedevs.com/en/effects/electric-magic-arrow-strike/) | `electric-magic-arrow-strike` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add electric-magic-arrow-strike` |
| 70 | [Ice Lance](https://00gamedevs.com/en/effects/ice-lance-study/) | `ice-lance-study` | medium (p95) | `fx.render`* | `npx 00gamedevs-vfx add ice-lance-study` |
| 81 | [Flame Magic Bolt](https://00gamedevs.com/en/effects/flame-magic-bolt/) | `flame-magic-bolt` | low (p95) | `scene.add` | `npx 00gamedevs-vfx add flame-magic-bolt` |

## beams. (11)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 05 | [Threadwoven Beam](https://00gamedevs.com/en/effects/continuous-beam/) | `continuous-beam` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add continuous-beam` |
| 06 | [Ringpulse Ray](https://00gamedevs.com/en/effects/pulse-beam/) | `pulse-beam` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add pulse-beam` |
| 07 | [Charged Light Cannon](https://00gamedevs.com/en/effects/charged-beam/) | `charged-beam` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add charged-beam` |
| 08 | [Forked Lightning Stream](https://00gamedevs.com/en/effects/arc-ray/) | `arc-ray` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add arc-ray` |
| 29 | [Solar Halo Beam](https://00gamedevs.com/en/effects/radiant-beam/) | `radiant-beam` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add radiant-beam` |
| 42 | [Dark Energy Siphon](https://00gamedevs.com/en/effects/soul-siphon/) | `soul-siphon` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add soul-siphon` |
| 45 | [Corrosive Venom Jet](https://00gamedevs.com/en/effects/venom-stream/) | `venom-stream` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add venom-stream` |
| 64 | [Sustained Arc](https://00gamedevs.com/en/effects/sustained-arc/) | `sustained-arc` | medium (quick) | `fx.render`* | `npx 00gamedevs-vfx add sustained-arc` |
| 65 | [Starblade Cataclysm](https://00gamedevs.com/en/effects/starblade-cataclysm/) | `starblade-cataclysm` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add starblade-cataclysm` |
| 73 | [Anime Flame Flow](https://00gamedevs.com/en/effects/anime-flame-shield/) | `anime-flame-shield` | medium (est.) | `fx.render`* | `npx 00gamedevs-vfx add anime-flame-shield` |
| 91 | [Dark Annihilation Beam](https://00gamedevs.com/en/effects/dark-annihilation-beam/) | `dark-annihilation-beam` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add dark-annihilation-beam` |

## area effects. (45)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 09 | [Healing Sigil](https://00gamedevs.com/en/effects/healing-field/) | `healing-field` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add healing-field` |
| 10 | [Flame-Etched Ground](https://00gamedevs.com/en/effects/burning-ground/) | `burning-ground` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add burning-ground` |
| 11 | [Sixfold Frost Sigil](https://00gamedevs.com/en/effects/frost-field/) | `frost-field` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add frost-field` |
| 12 | [Runic Mesh Barrier](https://00gamedevs.com/en/effects/magic-barrier/) | `magic-barrier` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add magic-barrier` |
| 27 | [Floating Rune Matrix](https://00gamedevs.com/en/effects/arcane-matrix/) | `arcane-matrix` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add arcane-matrix` |
| 30 | [Hooked Binding Sigil](https://00gamedevs.com/en/effects/binding-curse/) | `binding-curse` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add binding-curse` |
| 31 | [Thornvine Blossom Crown](https://00gamedevs.com/en/effects/thorn-crown/) | `thorn-crown` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add thorn-crown` |
| 34 | [Sand-Gathering Sigil](https://00gamedevs.com/en/effects/quicksand-seal/) | `quicksand-seal` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add quicksand-seal` |
| 37 | [Bubbling Venom Sigil](https://00gamedevs.com/en/effects/venom-pool/) | `venom-pool` | medium (quick) | `scene.add` | `npx 00gamedevs-vfx add venom-pool` |
| 47 | [Rift-Shattering Slashes](https://00gamedevs.com/en/effects/dimensional-rend/) | `dimensional-rend` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add dimensional-rend` |
| 48 | [Luminous Vortex Black Hole](https://00gamedevs.com/en/effects/black-hole/) | `black-hole` | medium (quick) | `scene.add` | `npx 00gamedevs-vfx add black-hole` |
| 49 | [Azure Blade Sweep](https://00gamedevs.com/en/effects/azure-sweep/) | `azure-sweep` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add azure-sweep` |
| 50 | [Gleaming Blade Trail](https://00gamedevs.com/en/effects/weapon-smear/) | `weapon-smear` | low (quick) | `attachWeapon` | `npx 00gamedevs-vfx add weapon-smear` |
| 51 | [Riftblade Sweep](https://00gamedevs.com/en/effects/spatial-sweep/) | `spatial-sweep` | medium (quick) | `scene.add` | `npx 00gamedevs-vfx add spatial-sweep` |
| 52 | [Riftblade Trail](https://00gamedevs.com/en/effects/spatial-smear/) | `spatial-smear` | medium (quick) | `attachWeapon` | `npx 00gamedevs-vfx add spatial-smear` |
| 53 | [Darkchain Sigil Rupture](https://00gamedevs.com/en/effects/darkchain-detonation/) | `darkchain-detonation` | low (p95) | `scene.add` | `npx 00gamedevs-vfx add darkchain-detonation` |
| 55 | [Golden Chain Rain](https://00gamedevs.com/en/effects/golden-chain-rain/) | `golden-chain-rain` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add golden-chain-rain` |
| 57 | [Red Circle Spell Indicator](https://00gamedevs.com/en/effects/spell-indicator-circle/) | `spell-indicator-circle` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add spell-indicator-circle` |
| 58 | [Red Sector Spell Indicator](https://00gamedevs.com/en/effects/spell-indicator-sector/) | `spell-indicator-sector` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add spell-indicator-sector` |
| 59 | [Red Rectangle Spell Indicator](https://00gamedevs.com/en/effects/spell-indicator-rectangle/) | `spell-indicator-rectangle` | low (p95) | `scene.add` | `npx 00gamedevs-vfx add spell-indicator-rectangle` |
| 60 | [Sacred Relic Descent](https://00gamedevs.com/en/effects/sacred-relic-descent/) | `sacred-relic-descent` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add sacred-relic-descent` |
| 62 | [Verdant Restoration](https://00gamedevs.com/en/effects/verdant-restoration/) | `verdant-restoration` | medium (quick) | `fx.render`* | `npx 00gamedevs-vfx add verdant-restoration` |
| 72 | [Ground Ice Eruption](https://00gamedevs.com/en/effects/ground-freeze-study/) | `ground-freeze-study` | medium (p95) | `fx.render`* | `npx 00gamedevs-vfx add ground-freeze-study` |
| 74 | [Ice Pillar Skill](https://00gamedevs.com/en/effects/ice-pillar-skill/) | `ice-pillar-skill` | low (est.) | `scene.add` | `npx 00gamedevs-vfx add ice-pillar-skill` |
| 75 | [Arcane Arrow Rain](https://00gamedevs.com/en/effects/arcane-arrow-rain/) | `arcane-arrow-rain` | medium (est.) | `scene.add` | `npx 00gamedevs-vfx add arcane-arrow-rain` |
| 76 | [Celestial Arrow Rain](https://00gamedevs.com/en/effects/celestial-arrow-rain/) | `celestial-arrow-rain` | low (est.) | `scene.add` | `npx 00gamedevs-vfx add celestial-arrow-rain` |
| 77 | [Hellfire Pillar](https://00gamedevs.com/en/effects/hellfire-pillar/) | `hellfire-pillar` | unassessed | `scene.add` | `npx 00gamedevs-vfx add hellfire-pillar` |
| 78 | [Energy Sword Wave](https://00gamedevs.com/en/effects/energy-sword-wave/) | `energy-sword-wave` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add energy-sword-wave` |
| 79 | [Meteor Strike](https://00gamedevs.com/en/effects/meteor-strike/) | `meteor-strike` | medium (est.) | `scene.add` | `npx 00gamedevs-vfx add meteor-strike` |
| 80 | [Dark Pillar Burst](https://00gamedevs.com/en/effects/dark-pillar-burst/) | `dark-pillar-burst` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add dark-pillar-burst` |
| 82 | [Lightning Fire Tornado](https://00gamedevs.com/en/effects/lightning-fire-tornado/) | `lightning-fire-tornado` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add lightning-fire-tornado` |
| 83 | [Thousand Slashes](https://00gamedevs.com/en/effects/thousand-slashes/) | `thousand-slashes` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add thousand-slashes` |
| 84 | [Dark Lightning](https://00gamedevs.com/en/effects/dark-lightning/) | `dark-lightning` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add dark-lightning` |
| 85 | [Azure Blade Barrage](https://00gamedevs.com/en/effects/energy-blade-flying-slash/) | `energy-blade-flying-slash` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add energy-blade-flying-slash` |
| 87 | [Hyperdimensional Meteor Arrow](https://00gamedevs.com/en/effects/hyperdimensional-meteor-arrow/) | `hyperdimensional-meteor-arrow` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add hyperdimensional-meteor-arrow` |
| 88 | [Colossal Doomsday Meteor Impact](https://00gamedevs.com/en/effects/doomsday-meteor/) | `doomsday-meteor` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add doomsday-meteor` |
| 89 | [Fire God Sword Descent](https://00gamedevs.com/en/effects/fire-god-sword/) | `fire-god-sword` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add fire-god-sword` |
| 90 | [Dark Gravity Sphere](https://00gamedevs.com/en/effects/dark-gravity-sphere/) | `dark-gravity-sphere` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add dark-gravity-sphere` |
| 92 | [Rainbow Meteor](https://00gamedevs.com/en/effects/colorful-big-explosion/) | `colorful-big-explosion` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add colorful-big-explosion` |
| 94 | [Thunderstorm](https://00gamedevs.com/en/effects/thunderstorm/) | `thunderstorm` | medium (p95) | `fx.render`* | `npx 00gamedevs-vfx add thunderstorm` |
| 95 | [Ultimate Thunder Lance Array](https://00gamedevs.com/en/effects/five-thunder-lances/) | `five-thunder-lances` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add five-thunder-lances` |
| 96 | [Rainbow Black Hole](https://00gamedevs.com/en/effects/rainbow-black-hole/) | `rainbow-black-hole` | medium (p95) | `fx.render`* | `npx 00gamedevs-vfx add rainbow-black-hole` |
| 97 | [Watercolor Rose](https://00gamedevs.com/en/effects/watercolor-rose/) | `watercolor-rose` | low (p95) | `scene.add` | `npx 00gamedevs-vfx add watercolor-rose` |
| 100 | [Rainbow Flame](https://00gamedevs.com/en/effects/rainbow-flame/) | `rainbow-flame` | medium (p95) | `fx.render`* | `npx 00gamedevs-vfx add rainbow-flame` |
| 101 | [Precision Sword Rain](https://00gamedevs.com/en/effects/precision-sword-rain/) | `precision-sword-rain` | medium (est.) | `fx.render`* | `npx 00gamedevs-vfx add precision-sword-rain` |

## explosions. (17)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 13 | [White-Hot Fireburst](https://00gamedevs.com/en/effects/fire-explosion/) | `fire-explosion` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add fire-explosion` |
| 14 | [Lightning Arc Burst](https://00gamedevs.com/en/effects/energy-burst/) | `energy-burst` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add energy-burst` |
| 15 | [Dust-Raising Shockwave](https://00gamedevs.com/en/effects/shockwave/) | `shockwave` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add shockwave` |
| 16 | [Shattering Frostburst](https://00gamedevs.com/en/effects/ice-shatter/) | `ice-shatter` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add ice-shatter` |
| 25 | [Surging Flame Tide](https://00gamedevs.com/en/effects/flame-surge/) | `flame-surge` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add flame-surge` |
| 28 | [Vortex Lightning Strike](https://00gamedevs.com/en/effects/thunder-strike/) | `thunder-strike` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add thunder-strike` |
| 33 | [Breaking Tidal Surge](https://00gamedevs.com/en/effects/tidal-surge/) | `tidal-surge` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add tidal-surge` |
| 35 | [Astral Ring Detonation](https://00gamedevs.com/en/effects/astral-convergence/) | `astral-convergence` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add astral-convergence` |
| 38 | [Molten Vein Fissure](https://00gamedevs.com/en/effects/magma-fissure/) | `magma-fissure` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add magma-fissure` |
| 43 | [Vitality Blossom](https://00gamedevs.com/en/effects/revival-bloom/) | `revival-bloom` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add revival-bloom` |
| 44 | [Falling Frost Spear Array](https://00gamedevs.com/en/effects/frost-lance-rain/) | `frost-lance-rain` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add frost-lance-rain` |
| 56 | [Billowing Airburst](https://00gamedevs.com/en/effects/billowing-airburst/) | `billowing-airburst` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add billowing-airburst` |
| 66 | [Starfire Explosion](https://00gamedevs.com/en/effects/starblade-explosion/) | `starblade-explosion` | medium (est.) | `scene.add` | `npx 00gamedevs-vfx add starblade-explosion` |
| 68 | [Rolling Flame Burst](https://00gamedevs.com/en/effects/rolling-fireburst/) | `rolling-fireburst` | low (est.) | `scene.add` | `npx 00gamedevs-vfx add rolling-fireburst` |
| 69 | [Comic Ink Arcs](https://00gamedevs.com/en/effects/comic-ink-arcs/) | `comic-ink-arcs` | medium (est.) | `scene.add` | `npx 00gamedevs-vfx add comic-ink-arcs` |
| 93 | [Fireworks Bloom](https://00gamedevs.com/en/effects/fireworks-bloom/) | `fireworks-bloom` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add fireworks-bloom` |
| 98 | [Stellar Explosion Magic](https://00gamedevs.com/en/effects/stellar-explosion/) | `stellar-explosion` | medium (p95) | `scene.add` | `npx 00gamedevs-vfx add stellar-explosion` |

## vortices. (4)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 17 | [Leaf-Swept Vortex](https://00gamedevs.com/en/effects/wind-vortex/) | `wind-vortex` | medium (quick) | `scene.add` | `npx 00gamedevs-vfx add wind-vortex` |
| 18 | [Sand-Swept Vortex](https://00gamedevs.com/en/effects/dust-devil/) | `dust-devil` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add dust-devil` |
| 19 | [Flame-Swept Vortex](https://00gamedevs.com/en/effects/fire-vortex/) | `fire-vortex` | medium (quick) | `scene.add` | `npx 00gamedevs-vfx add fire-vortex` |
| 20 | [Runic Ring Vortex](https://00gamedevs.com/en/effects/energy-vortex/) | `energy-vortex` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add energy-vortex` |

## smoke. (5)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 21 | [Billowing Smoke Column](https://00gamedevs.com/en/effects/smoke-column/) | `smoke-column` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add smoke-column` |
| 22 | [Ground-Hugging Mist](https://00gamedevs.com/en/effects/ground-fog/) | `ground-fog` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add ground-fog` |
| 23 | [Rising Steam Jet](https://00gamedevs.com/en/effects/steam-jet/) | `steam-jet` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add steam-jet` |
| 24 | [Dispersing Smoke Puff](https://00gamedevs.com/en/effects/smoke-puff/) | `smoke-puff` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add smoke-puff` |
| 67 | [Interactive Ground Fog](https://00gamedevs.com/en/effects/interactive-ground-fog/) | `interactive-ground-fog` | medium (est.) | `fx.render`* | `npx 00gamedevs-vfx add interactive-ground-fog` |

## shields. (4)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 39 | [Prismatic Crystal Bulwark](https://00gamedevs.com/en/effects/prism-guard/) | `prism-guard` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add prism-guard` |
| 40 | [Prismatic Crystal Block](https://00gamedevs.com/en/effects/prism-parry/) | `prism-parry` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add prism-parry` |
| 63 | [Aegis Weave](https://00gamedevs.com/en/effects/aegis-weave/) | `aegis-weave` | medium (quick) | `fx.render`* | `npx 00gamedevs-vfx add aegis-weave` |
| 71 | [Crystal Ice Shield](https://00gamedevs.com/en/effects/ice-shield-study/) | `ice-shield-study` | medium (p95) | `fx.render`* | `npx 00gamedevs-vfx add ice-shield-study` |

## portals. (1)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 41 | [Gate of Astral Tracery](https://00gamedevs.com/en/effects/astral-gate/) | `astral-gate` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add astral-gate` |

## environment. (1)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 46 | [Windswept Meadow](https://00gamedevs.com/en/effects/painterly-grass/) | `painterly-grass` | low (quick) | `scene.add` | `npx 00gamedevs-vfx add painterly-grass` |

## screen effects. (2)

| # | effect | id | load | hook | install |
|---|---|---|---|---|---|
| 61 | [Impact Frame](https://00gamedevs.com/en/effects/impact-frame/) | `impact-frame` | high (p95) | `EffectComposer` | `npx 00gamedevs-vfx add impact-frame` |
| 99 | [Impact Frame 2](https://00gamedevs.com/en/effects/impact-frame-2/) | `impact-frame-2` | high (p95) | `fx.render`* | `npx 00gamedevs-vfx add impact-frame-2` |
