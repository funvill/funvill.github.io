---
title: "Petal Wall - the first full print"
date: 2026-12-19 12:00:00
slug: petal-wall-first-print
categories:
  - Projects
tags:
  - 3d-printing
  - print-log
  - led
  - art
  - flowers
  - ai
excerpt: "Notes from printing and assembling the first 19-petal LED succulent wall: what worked, what didn't and what to change."
header:
  teaser: /uploads/2026/petal-wall-first-print-lit.webp
---
[Project page](/projects/2026-petal-wall/) - [Print log](/print-log/) - [Model files and editor source](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-19-petal-wall) - [Editor](https://blog.abluestar.com/petal-wall/) - After this: [Tentacle wall](/tentacle-wall/) and [Under the sea wall](/under-the-sea-wall/)

I printed every part of a full wall, put it together and plugged in the LEDs. It works. It also showed me seven things to change.

![The first printed wall on my desk: 19 white agave-leaf petals on black hex bases, lit from underneath in green, blue, pink and red](/uploads/2026/petal-wall-first-print-lit.webp)

## What I printed

The design came from version **1.0.8** of the editor, on December 14, 2026. **[Open this exact design in the editor](https://blog.abluestar.com/petal-wall/#v=1.0.8&rings=2&tipCurl=0.3&extraReach=0&numbers=false&seed=0)**.

- Hex outline, 2 rings: 19 bases and 19 petal pieces. The centre piece is a cluster of six small petals.
- Agave leaf, tip curl 0.3, extra reach 0, seed 0.
- Numbers on bases turned off, so all 19 bases are the same part.
- Everything else at its default. Bases in black, petals in white.

That's about 27 × 23 cm, with the petals standing up to about 8 cm off the bases. I used small zip ties to join the bases instead of the 42 M3 bolts and nuts the order sheet asks for.

- Printer: Prusa MK3.5
- Filament: PLA, white petals and black bases
- Filament used: 523 g for the petals and the bases (slicer estimate)
- Print time: 27 h 24 min for the petals and the bases (slicer estimate)
- Layer height, walls, infill: 0.2 mm layers, 3 walls and 15% infill
- Supports: none
- Model files: [petals, bases and the saved design on GitHub](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-19-petal-wall)

I didn't keep the real numbers. The filament and time come from slicing the same plates again in PrusaSlicer for the MK3.5.

## How I made it

I made an editor that runs in the browser and generates the 3D models, with Claude writing the code. You pick a shape, the size and how the petals lean, and it exports every part as an STL. The [project page](/projects/2026-petal-wall/) has more on how it works.

![The two-ring design in the editor, put together with the lights on](/uploads/2026/petal-wall-render-together.webp)

That's the model as designed. The first test bases told me what the petals needed, and I asked for it like this:

> The petal should be attached to the base without a stem.

## What went right

The LED mount. Each base holds one 12 mm square LED pixel from behind, and its tabs clip through a 12.2 mm hole. They snap in really nicely. That hole size came from the LED gauge in the test pack.

The rest of it went together too. The editor found no clashes, and every part printed.

![The front of the bases before the petals go on: an LED dome in the middle of each hex and the pin holes around it, with one white filament pin poking through near the middle](/uploads/2026/petal-wall-first-print-bases-front.webp)

## What went wrong

### Not enough light

The petals are white PLA and they don't let enough of the light out. That's why the next version was [hollow tentacles](/tentacle-wall/) in semi-transparent PLA.

### Too many small bases

Nineteen separate bases means nineteen prints to clean up and a lot of joints. The bases could be printed as a few larger pieces instead. The whole wall is about 257 × 223 mm, a little too big for a 250 × 210 mm bed, but a cluster of seven fits. The zip ties worked fine as joiners, which is worth knowing.

![The back of the bases joined with small white zip ties at the joints, before the LEDs went in](/uploads/2026/petal-wall-first-print-zip-ties.webp)

### Pins fall through

Since 1.0.7 each petal sits on three pins cut from 1.75 mm filament. The holes in the bases go right through, on purpose, so a pin cut too long just pokes out the back. The trouble is a loose pin drops straight through, and then you can't tell if the petal is really pinned. You can see one poking out of the front of the bases in the picture above. The order sheet does say to glue the pins into the petals first, but it's easy to miss.

### The IDs are hidden

Every petal has its number cut under its foot. Once it's on its base you can't see it, so finding out which petal is which means pulling them off again.

### Tips that don't match

The tips of the petals are all slightly different at the very point. The leaf outline narrows to nothing, so the last few layers are thinner than the nozzle, and the slicer handles them a little differently every time. A rounded tip, or one that ends at a fixed thickness, would print the same on every petal.

### No room for the wire

The base barely fits the LED. With 16 mm deep bases there's nowhere to put the spare cable between LEDs, so it ended up looped across the back.

![The back of the finished wall: the LED string looping from base to base, with the spare cable between pixels piled across the bases](/uploads/2026/petal-wall-first-print-led-wiring.webp)

### Every petal printed on its own

There only seemed to be two styles of petal on the outside ring, the ones that point at a face of the hexagon and the ones that point at a corner. So why print all 19 separately? The answer was the deliberate random variation: every petal got a slightly different length, tilt and turn, so no two were the same.

This one is already fixed. Version **1.0.9** adds a **Variation** setting. At 1, the default, nothing changes and old links still build the same wall. At 0, petals that come out the same are grouped into types. Each type is one file with a count, the type's letter is cut under its foot, and the petal map shows the letter in every spot. My wall goes from 19 petal files to four: A ×1, b ×6, C ×6 and d ×6. Here's [the same wall with petal types](https://blog.abluestar.com/petal-wall/#v=1.0.9&rings=2&tipCurl=0.3&extraReach=0&numbers=false&variation=0&seed=0).

The trade-off is that six identical petals in a ring look more regular than the carved ones. A few variants per type could bring some of that back.

## What I'd change next time

- Print the base in a few larger pieces instead of many small ones.
- Glue the filament pins into the petals before putting them on the base.
- Give the petals a rounded tip, not a pointy one.
- Print the petals as a few types with a count, instead of all 19 one by one.

## Prior art

The look comes from [Herschel Shapiro](https://herschelshapiro.com/), mostly [Succulent III](https://herschelshapiro.com/succulent-iii/), which is hundreds of hand-carved pine petals in a spiral. His [Light Flower](https://herschelshapiro.com/light-flower/) puts LEDs between 3D-printed petals. Mine puts one under each petal.

[parete.studio](https://parete.studio/) is a browser tool that designs printed wall art on a hex grid. It has no lights.
