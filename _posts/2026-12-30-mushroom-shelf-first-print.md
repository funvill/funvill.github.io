---
title: "Mushroom shelf - the first print"
date: 2026-12-30 12:00:00
slug: mushroom-shelf-first-print
categories:
  - Projects
tags:
  - 3d-printing
  - print-log
  - furniture
  - art
  - ai
excerpt: "Notes from the first print of a mushroom-shaped wall shelf with a hidden screw-on mount: what worked and what looked wrong."
header:
  teaser: /uploads/2026/mushroom-shelf-first-print-front.webp
---
[Project page](/projects/2026-3d-print-log/) - [Print log](/print-log/) - [Model files](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-30-mushroom-shelf) - [Time-lapse on YouTube](https://youtu.be/LfrbGWSz9_Q)

I printed the first full version of the mushroom shelf. It printed well and the wall mount is right. The cap still needs work before it looks like a real mushroom.

![A white 3D-printed mushroom shelf held against a wall: a flat wavy-edged top over a funnel of thin gills that narrows to a tip](/uploads/2026/mushroom-shelf-first-print-front.webp)

## What I printed

A wall shelf shaped like an oyster mushroom. The top is flat for small things under 1 kg. The underside is a funnel covered in gills that runs down the wall to a tip. It hangs on a separate flat plate that screws to the wall with three countersunk screws, so no screw heads show.

- Printer: Bambu Lab P3C
- Filament: PLA, white
- Filament used: 364 g for the cap and the wall mount together
- Print time: 12 h 19 min for both parts in one job, 800 layers
- Layer height, walls, infill: 0.2 mm layers. Cap at 4 walls and 25% infill, wall mount at 5 walls and 100% infill
- Supports: none. The cap's 3MF has them switched on; I printed without.
- Model files: [cap and wall mount (3MF) on GitHub](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-30-mushroom-shelf)

The cap prints upside down, with the flat top on the bed.

![The finished cap still on the bed of the Bambu Lab P3C, printed upside down with the flat top on the plate and the stem pointing up](/uploads/2026/mushroom-shelf-first-print-on-printer.webp)

## How I made it

I designed it with Claude, using its 3D Builds tool. I described what I wanted in plain words, looked at the model it made and asked for changes. It took four rounds to get to the version I printed. These are parts of the prompts I used, trimmed.

![The 3D model seen from the front and from the back: a cream cap with a flat top and gilled funnel, and behind it the brown wall plate in its pocket with three screws](/uploads/2026/mushroom-shelf-first-print-model.webp)

That's the model as designed, from the front and from the back. The brown part is the wall plate, with its three screws.

The first one:

> Help make me a shelf that looks like a mushroom that will be 3D printed. The shelf should use a separate part that gets screwed into the wall, then the mushroom part gets attached to the part that gets screwed in. Make a designer tool that allows me to change some of the parameters, size, etc.

The first version looked like a wooden shelf with ribs under it, so the next two were about the shape:

> This should be much more organic in its shape. Research what real mushrooms look like and in the designer allow for changing the mushroom type, extending the gills, making more wavy gills, putting a ruffle in the edge of the mushroom.

> It needs to look a lot more like a real mushroom, more organic. See this image of oyster mushrooms. It will be printed upside down so you can add a curl for the lip of the mushroom.

And the last one, for the stem:

> The bottom should go into the wall, it should have a cut off section.

The settings I can change in the design are the mushroom type, width, depth and height, the curl of the lip, the lobes along the edge and the number, depth and waviness of the gills.

## Time-lapse

<iframe width="560" height="315" src="https://www.youtube.com/embed/LfrbGWSz9_Q" title="Mushroom wall shelf time-lapse" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## What went right

The wall mount. The back half printed really well, and the mount is exactly what I was looking for. The back of the cap is flat with a pocket in it, and the plate that screws to the wall sits in that pocket.

![The flat back of the cap, with a long rectangular pocket down the middle for the wall plate](/uploads/2026/mushroom-shelf-first-print-back-pocket.webp)

![The white wall plate held next to the pocket in the back of the cap, one end cut at an angle to make the hook](/uploads/2026/mushroom-shelf-first-print-mount-plate.webp)

The rest of the print came out clean too.

## What went wrong

### The gills stop short of the rim

The gills don't run all the way up to the edge of the cap, so they look a little stunted. Most people won't see it, since nobody looks up underneath a shelf.

![The underside of the cap from below: the gills end in a step before the smooth rolled edge of the cap](/uploads/2026/mushroom-shelf-first-print-gills.webp)

### It still looks too rigid

The shape is too straight. It needs to be looser and less even before it looks like something that grew.

### The tip is blunt

The very bottom of the stem ends in a blunt nub. It should come to a point.

## Prior art

These are the shelves I gave as examples of the look I was after:

- [Layered mushroom wall shelves](https://www.etsy.com/ca/listing/4629997473/layered-mushroom-wall-shelves-tiered) on Etsy
- [Mushroom wall shelf set](https://www.etsy.com/ca/listing/4609626875/mushroom-wall-shelf-set-look-three) on Etsy
- The [Strata](https://copenhagencrafter.dk/en/produktkategori/hylder/strata/) and [Crispa](https://copenhagencrafter.dk/en/produktkategori/hylder/crispa/) shelves from Copenhagen Crafter
- [A mushroom shelf on Instagram](https://www.instagram.com/p/Dhddas8siT4/)

Both Etsy shelves hang on a hidden bracket that screws to the wall, the same idea as my wall mount.
