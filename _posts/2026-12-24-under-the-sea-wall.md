---
title: "Under the sea wall"
date: 2026-12-24 12:00:00
slug: under-the-sea-wall
categories:
  - Projects
tags:
  - 3d-printing
  - print-log
  - led
  - ws2812
  - art
  - ai
excerpt: "Thirty-four different corals, shells and gemstones in semi-transparent PLA, each over its own LED, and why they blur together on the wall."
header:
  teaser: /uploads/2026/under-the-sea-wall-lit.webp
---
[Project page](/projects/2026-petal-wall/) - [Print log](/print-log/) - [Model files](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-24-under-the-sea-wall) - [Video on YouTube](https://youtu.be/3DdZEzHvtAQ) - Before this: [Tentacle wall](/tentacle-wall/) and [Petal Wall](/petal-wall-first-print/)

I printed a wall of corals, shells, sea plants and gemstones, every one a different shape and every one lit from inside. They all printed and fit. Put together, they all fade into one big glowing blob.

![The wall lit in red, pink and blue: clear corals, crystals, shells and a few tentacles packed together on hex bases](/uploads/2026/under-the-sea-wall-lit.webp)

## What I printed

These are 34 different objects: 30 from the sea floor, three gemstones and a unicorn horn. Each one is a thin hollow shell on a hex foot, and they sit on the same 50 mm LED bases as [the petals](/petal-wall-first-print/) and [the tentacles](/tentacle-wall/). Some of the tentacles fill the gaps in the photos.

- Printer: Prusa MK3.5
- Filament: PLA, semi-transparent white
- Filament used: 636 g for all 34, without the bases (slicer estimate)
- Print time: 46 h 12 min over three prints (slicer estimate)
- Layer height, walls, infill: 0.2 mm layers, 3 walls and 15% infill
- Supports: none
- Model files: [all the objects on GitHub](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-24-under-the-sea-wall)

I didn't keep the real numbers, so the filament and time come from slicing the files again. That's about 19 g each. It doesn't count a bed of 14 that failed. I took two objects off, printed the other 12 again, and that worked.

![A clear cluster of tube worms held in one hand, four ribbed tubes with frilly tops on a lumpy hex foot](/uploads/2026/under-the-sea-wall-coral-in-hand.webp)

## How I made it

I designed them with Claude, using its 3D Builds tool, about ten objects at a time. I'd look at a set, leave comments on the ones I wanted changed, print them and start the next set. These are parts of the prompts I used, trimmed.

It started from the tentacle:

> I want more of a unicorn twist in the tip. When I print it and put it in any orientation inside the grid, it should look unique and different than all the other items. It should not be symmetrical.

Then the gemstones and the light:

> Add 3 new objects. These should all look like crystals and gemstones.

> Try to make the walls as thin as possible, and have a direct line of sight from the LED at the bottom to the top of each object.

By the third set it had drifted to turtles and treasure chests, and I asked for something more natural:

> It should be more coral and sea plants. These animals are too cliché, as if it was an aquarium in someone's office. We are looking for more natural environments that are found at the bottom of the sea.

![Models of all 34 objects in rows: corals, crystals, shells, sponges, sea pens, a geode, a nautilus and others, each on the same hex foot](/uploads/2026/under-the-sea-wall-model.webp)

Those are the 34 models as designed.

## Video

<iframe width="560" height="315" src="https://www.youtube.com/embed/3DdZEzHvtAQ" title="Under the sea wall video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

The video shows the wall running through its light patterns, the bases, and the wiring on the back.

## What went right

### Every one is different

It's a 3D printer, so you don't have to make them all the same. It was interesting to design each and every one of them.

### The gemstones

The gemstones are probably my favourite of the group, along with the cones and columns from the coral.

![A geode with crystals inside it next to a cluster of tall quartz crystals, both lit bright green](/uploads/2026/under-the-sea-wall-gemstones.webp)

![One of the columns in my hand: a tall clear tube with a criss-cross pattern and two shorter ones beside it](/uploads/2026/under-the-sea-wall-column-in-hand.webp)

### They're light and quick

They don't use a lot of PLA and they were quick to print.

### The cone in the foot

There's a cone inside the foot that opens up from the LED to let the light spread out. I think it helped.

![The bottom of one object: a clear hex foot with the LED hole in the middle and three small pin holes](/uploads/2026/under-the-sea-wall-foot.webp)

## What went wrong

### They all merge together

There isn't enough definition between one object and the next, so you can't pick one out of the crowd. I think it's the light bleeding between them. Everything is glowing, so it all fades into one blob.

### Hot spots

The LEDs make a very bright spot low down inside each object, and the rest of it is a lot dimmer.

![The geode lit yellow, with a narrow bright streak right over the LED and the top of the shell much dimmer](/uploads/2026/under-the-sea-wall-hot-spots.webp)

### Dark lines in the print

There are a few dark lines on all of the objects. Each is about one layer, like the PLA got burnt there. This was my old Prusa, so it might have had something to do with that.

![The sea lily held in my hand, with a thin brown speckled line running right around the cup on one layer and a few brown specks elsewhere](/uploads/2026/under-the-sea-wall-dark-line.webp)

### It looks cheap

The semi-transparent PLA looks like cheap plastic.

### The bases are too heavy

The objects are light, but the bases under them use too much plastic.

I don't think I'll continue with this one.
