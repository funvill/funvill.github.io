---
title: "Tentacle wall"
date: 2026-12-20 12:00:00
slug: tentacle-wall
categories:
  - Projects
tags:
  - 3d-printing
  - print-log
  - led
  - ws2812
  - art
  - ai
excerpt: "Hollow tentacles in semi-transparent PLA on hex LED bases: the light shimmers through them, but the plastic looks cheap."
header:
  teaser: /uploads/2026/tentacle-wall-lit.webp
---
[Project page](/projects/2026-petal-wall/) - [Print log](/print-log/) - [Model files](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-20-tentacle-wall) - [Video on YouTube](https://youtu.be/9PeLfN5GHP4) - [Editor](https://blog.abluestar.com/petal-wall/) - Before this: [Petal Wall](/petal-wall-first-print/) - After this: [Under the sea wall](/under-the-sea-wall/)

I printed a wall of hollow tentacles that glow from the inside. The semi-transparent plastic worked and the light shimmers in a good way, but it never looked right. I like it better than the flower petals and I still don't like it.

![The tentacle wall from above on a grey tray: clear twisting tentacles on hex bases, lit red in the middle and going through orange, green and blue toward the edges](/uploads/2026/tentacle-wall-lit.webp)

## What I printed

I built these after [the petals](/petal-wall-first-print/), because the petals didn't let out enough light. The goal was a semi-transparent object that would glow. Each tentacle is a hollow shell on a hex foot, and it sits on the same 50 mm LED bases as the petals. The LED comes up through a hole in the foot.

- Printer: Prusa MK3.5
- Filament: PLA, semi-transparent white
- Filament used: about 710 g for 37 tentacles, without the bases (slicer estimate)
- Print time: about 30 h for 37 tentacles, without the bases (slicer estimate)
- Layer height, walls, infill: 0.2 mm layers, 3 walls and 15% infill
- Supports: none
- Model files: [tentacles and bases on GitHub](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-20-tentacle-wall)

I didn't keep the real numbers. The filament and time come from slicing the same files again in PrusaSlicer for the MK3.5. It works out to about 19 g for one tentacle, and a set of seven is 169 g and 6 h 56 min.

I started by printing them one at a time, then as seven sets of two, and then as a full set of seven. The sets are joined at the feet.

![One clear twisted tentacle held in front of the lit wall, next to an empty base with a green LED showing](/uploads/2026/tentacle-wall-single.webp)

## How I made it

The shape comes from the browser editor I made with Claude for the Petal Wall. Tentacle is one of its shapes. This is [the design I printed from, in the editor](https://blog.abluestar.com/petal-wall/#v=1.0.18&rings=2&shape=tentacle&reach=1.9&ridgeCup=0.8&tipCurl=-0.3&sway=0.65&tiltCentre=70&tiltRim=58&lean=in&twist=83&turn=180&rimSize=0.95&basePieces=clusters&printAs=joined&seed=0).

![Models of the tentacles: one on its own, a pair joined at the foot, and a set of seven](/uploads/2026/tentacle-wall-model.webp)

Those are the models as designed: one, a pair and a set of seven.

The light was the first thing I asked for:

> When the LED bulb enters the shape, it should be a cone hole to allow for the light to go from the LED hole to the full interior.

Then it took a few rounds of fixes to get them to print cleanly. The letter cut under each foot kept failing, and so did the small gaps where three feet met. The slicer was also filling in the walls:

> For any shape that is hollow we want only walls and no infill.

And the last fix was the holes for the filament pins:

> The peg holes are too small and also have problems printing.

## Video

<iframe width="560" height="315" src="https://www.youtube.com/embed/9PeLfN5GHP4" title="Tentacle wall video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

The video goes through some of the light patterns I made for the wall. The LEDs are WS2812s, run by an ESP32.

## What went right

### It glows

The semi-transparency worked, and it shimmers in a good way.

![A close-up of the front row: the light runs up the inside of each tentacle as a bright rippled streak of green and blue](/uploads/2026/tentacle-wall-close-up.webp)

### They're light

They're really light and don't use a lot of plastic. The foot has a little cone inside it to let the light spread out.

![The bottom of one tentacle: a flat hex foot with a round hole in the middle for the LED](/uploads/2026/tentacle-wall-foot.webp)

## What went wrong

### It looks cheap

It looks like cheap plastic. I wanted it to look like art.

### Tentacles should move

If something is this shape, I feel like it should move, and these don't. It just looks off.

I think I'm abandoning this one.

## Prior art

The editor's shapes that fill the whole hexagon came from looking at three pieces by Herschel Shapiro: [Ocean's Pull II](https://herschelshapiro.com/oceans-pull-II/), [Retro Dimension II](https://herschelshapiro.com/retro-dimension-ii/) and [Sweepy Sprouts](https://herschelshapiro.com/sweepy-sprouts-narra/). Mine share the idea of one repeated shape on a grid, each turned its own way.
