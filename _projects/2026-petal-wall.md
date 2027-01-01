---
title: "(2026) Petal Wall"
date: 2026-12-13 00:00:00
slug: 2026-petal-wall
categories:
  - Projects
tags:
  - 3d-printing
  - led
  - art
  - flowers
  - code
  - web
  - ai
excerpt: "A browser-based generator for a 3D-printed succulent wall sculpture: petals on hex bases, one LED under each petal, every part exported as an STL."
header:
  teaser: /uploads/2026/petal-wall-first-print-lit.webp
toc: false
---
> A 3D-printed succulent for the wall, with a light under every petal.

## Overview

![The first printed wall on my desk: 19 white agave-leaf petals on black hex bases, lit from underneath in green, blue, pink and red](/uploads/2026/petal-wall-first-print-lit.webp)

Petal Wall is a wall sculpture that looks like a succulent seen from the front. Each petal grows out of its own hex-shaped foot, the feet sit on hex bases, and the bases join into one panel that hangs on the wall. Under every petal there's an addressable LED pixel, so the whole flower lights from inside.

I designed it in an editor I made to generate the 3D models for my 3D printer. It runs in the browser: pick a shape, the size and how the petals lean, and it builds every part and exports them as STL files ready to slice. There's nothing to install and no server.

**[Open the editor](https://blog.abluestar.com/petal-wall/)**

The project is open source. The models, the editor and the firmware are on GitHub in [funvill/3d-printer-model-log](https://github.com/funvill/3d-printer-model-log).

## Three versions

It turned into three different walls, all on the same LED bases. Each one has its own print log post.

**[Petal Wall](/petal-wall-first-print/)**, December 2026. White agave leaves that lean over the LEDs. It works, but the petals don't let out enough light.

![The first wall lit from underneath in green, blue, pink and red](/uploads/2026/petal-wall-first-print-lit.webp)

**[Tentacle wall](/tentacle-wall/)**, December 2026. Hollow tentacles in semi-transparent PLA. They glow and shimmer, but they look like cheap plastic.

![The tentacle wall from above, red in the middle and blue at the edges](/uploads/2026/tentacle-wall-lit.webp)

**[Under the sea wall](/under-the-sea-wall/)**, December 2026. Thirty-four different corals, shells and gemstones. Interesting one at a time, but together they blur into one glow.

![The under the sea wall lit in red, pink and blue](/uploads/2026/under-the-sea-wall-lit.webp)

I don't think I'll continue with the last two. The bases, the LED mount and the firmware are still good, and I've already reused the bases for some [glowing morel mushrooms](/glowing-morel-mushrooms/).

## The editor

![The editor with the two-ring wall at Variation 0: the lit flower on the left, and on the right the settings panel reading 19 petals of 4 types, no clashes, and prints without supports on a 250 x 210 mm printer](/uploads/2026/petal-wall-editor.webp)

- **Shapes.** Six leaf shapes (agave, echeveria, quill, teardrop, faceted, pinecone) that lean over the LED from beside it, and seven that fill the whole hexagon and glow from inside (horn, sprout, tentacle, crystal, lotus bud, scallop shell, flame). There are eight starting looks, from Succulent to Scallop shells.
- **Outline and size.** A hexagon in rings, a circle or a rectangle. The centre base carries a cluster of six small petals; out from there it's one petal per base, getting longer and flatter toward the rim.
- **Variation.** Every petal gets small random changes to its length, tilt and turn, so no two match, like the carved ones. Set Variation to 0 (since 1.0.9) and petals at the same distance and angle come out the same, so you print a handful of types several times each. My two-ring wall drops from 19 different petals to 4.
- **Checks.** Apply builds the real parts and tests every pair of neighbours for clashes, every petal for the order it has to go in, and every part for anything that won't print without supports on a 250 × 210 mm bed. It reports problems; it never fixes them by itself.
- **Lights.** The 3D view shows the LEDs lit, with colour effects and a choice of filament, so you can judge the glow before you print.
- **Explode.** Pulls the parts apart, layer by layer, to show how it goes together.
- **Sharing.** The address bar holds the whole design. Copy the link and anyone gets the same wall.

![The two-ring design put together with the lights on and shadows](/uploads/2026/petal-wall-render-together.webp)

![The same wall exploded: petals, filament pins, bases, LEDs and the French cleat, one layer behind another](/uploads/2026/petal-wall-render-exploded.webp)

## How it prints and goes together

One zip has everything: each petal and base on its own, the same parts laid out on print plates, the French cleat as an STL and a DXF, a full-size petal map, the order sheet and the settings.

1. **Print the test pack first.** It checks the pin fit, the LED hole, the joints and the numbers on your printer, with a petal in the shape you picked.
2. **Print the plates.** Petals print standing on their foot, six or seven to a plate, so the thin tips get time to cool. Bases print plate-down. Nothing needs supports.
3. **Cut the pins.** Each petal locates on three pins cut from 1.75 mm filament, about 9 mm long. Glue them into the petal first.
4. **Join the bases.** Cone pegs line them up and an M3 bolt and nut hold each shared face. On the first wall I used small zip ties instead.
5. **Snap in the LEDs.** Each base holds one 12 mm pixel from behind; its tabs clip through the hole in the base.
6. **Press the petals in,** in the order on the sheet, using the petal map to see which goes where and which way it grows.
7. **Hang it** on the French cleat. The cleat holds the panel 10 to 12 mm off the wall, which leaves room for the wiring.

Printing on plates saves a lot of time, because a petal printed alone spends up to half its time waiting for thin layers to cool. PrusaSlicer's estimates for the default seven-base design, on a Prusa MK3.5 with generic PLA and the 0.20 mm SPEED profile:

| Print | Time |
| --- | --- |
| 7 petals, one at a time | 9 h 7 min |
| 7 petals on a plate | 5 h 15 min |
| 7 bases on a plate | 3 h 53 min |

The two-ring wall is about 27 × 23 cm, with the petals standing up to about 8 cm off the bases. The petals and bases come to about 523 g of PLA, estimated by slicing the files again.

![The back of the first wall: the LED string looping from base to base, one square LED pixel in every base](/uploads/2026/petal-wall-first-print-led-wiring.webp)

## Known issues

From the first full print. The [full notes](https://github.com/funvill/3d-printer-model-log/blob/main/2026-12-19-petal-wall/print-feedback.md) have the research and options for each:

1. Nineteen small bases is a lot of printing and joining. A few larger pieces may be better.
2. The filament pins can fall through the open holes in the bases, so you can't tell if a petal is really pinned.
3. Each petal's ID is under its foot, so you have to pull a petal off to read it.
4. The pointy tips print slightly differently on every petal.
5. There's barely room in a base for the LED and its spare cable.
6. The LED mount works well. Not an issue, just a keeper.
7. Printing every petal individually was unnecessary. Fixed in 1.0.9 with petal types.

## Updates

Progress reports, newest first:

- [December 24, 2026: the under the sea wall](/under-the-sea-wall/)
- [December 20, 2026: the tentacle wall](/tentacle-wall/)
- [December 19, 2026: the first full print](/petal-wall-first-print/)

They're also in the [print log](/print-log/) with everything else I've printed.

## How it was made

The editor is plain JavaScript modules with no build step: [three.js](https://threejs.org/) for the 3D view, [manifold-3d](https://github.com/elalish/manifold) compiled to WebAssembly for the solid geometry, and [lil-gui](https://lil-gui.georgealways.com/) for the settings. The heavy work runs in web workers, so the page stays responsive while it builds. It was designed and written with Claude, starting from a research conversation and a written spec, with a test suite that checks every part for clashes and printability. Every change raises the version number, and the version is in every link and file it makes.

The sea objects were designed in Claude's 3D Builds tool instead. The lights run on an ESP32 with FastLED.

Source: [the editor](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-19-petal-wall/editor), [the firmware](https://github.com/funvill/3d-printer-model-log/tree/main/core/led-firmware) and [the spec for the hex base](https://github.com/funvill/3d-printer-model-log/tree/main/core/hexagon-base), which has every dimension if you want to make something that fits it.

## Prior art

The look comes straight from [Herschel Shapiro](https://herschelshapiro.com/). His [Succulent III](https://herschelshapiro.com/succulent-iii/) is hundreds of pointed, hand-carved pine petals in a spiral, small and steep in the centre and long and flat at the rim. That's the shape I'm aiming for. His [Succulent](https://herschelshapiro.com/succulent/) is the same idea in 104 3D-printed pieces. [Light Flower](https://herschelshapiro.com/light-flower/) adds LEDs: 780 printed petals over an LED string. In [his video about building it](https://www.youtube.com/watch?v=UTK6_9AQjgE) he tried printing thin shells over the LEDs, got faint, uneven colour, and moved the LEDs between the petals instead. Some still show as points of light. Hiding the LED under its own petal is the part I'm trying to add.

[parete.studio](https://parete.studio/) is the other half. It's a slider-based tool in the browser that designs printed wall art on a hex or radial grid, checks that neighbouring pieces don't touch, and prints a numbered paper map so every piece goes in its own pocket. It has no lights, and it's closed and tied to one printer brand, so I built my own.

[Lotus](https://github.com/denverquane/lotus) is another LED flower, with its own layout and pattern code.
