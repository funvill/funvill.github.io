---
title: "Glowing morel mushrooms"
date: 2027-01-01 13:00:00
slug: glowing-morel-mushrooms
categories:
  - Projects
tags:
  - 3d-printing
  - print-log
  - led
  - art
  - ai
excerpt: "Five hollow morel mushrooms in white PLA that sit over an LED and glow through the pits in their caps, with notes on what came out too thick."
header:
  teaser: /uploads/2027/glowing-morel-mushrooms-lit.webp
---
[Project page](/projects/2026-3d-print-log/) - [Print log](/print-log/) - [Model files](https://github.com/funvill/3d-printer-model-log/tree/main/2027-01-01-glowing-morel-mushrooms) - [Video and time-lapse on YouTube](https://youtu.be/XT9Ub73xQuw) - [Petal Wall](/projects/2026-petal-wall/)

I printed five morel mushrooms that each sit on top of an LED and glow from the inside. They look really good. They're also way heavier and thicker than they need to be.

![Five white 3D-printed morel mushrooms on hex bases, glowing orange and red through the pits in their caps, with other lit prints in pink and blue behind them](/uploads/2027/glowing-morel-mushrooms-lit.webp)

## What I printed

Five variations of a morel: tall, round base, classic, crooked and short. Each one is a single hollow piece. The skin in the pits of the cap is thin enough for the light to come through, and the ridges and the stem are thicker to block it.

Each mushroom has a hex foot that fits the LED bases from my [Petal Wall](/projects/2026-petal-wall/), one mushroom per base. The LED shines up through a hole in the foot. They're between 64 and 89 mm tall, and the foot is 49.4 mm across the flats.

- Printer: Bambu Lab P3C
- Filament: PLA, white
- Filament used: 268 g for all five
- Print time: 10 h 19 min for all five in one job
- Layer height, walls, infill: 0.16 mm layers, 2 walls and 100% infill. I meant to print at 10%.
- Supports: none
- Model files: [all five morels (3MF) on GitHub](https://github.com/funvill/3d-printer-model-log/tree/main/2027-01-01-glowing-morel-mushrooms)

They print standing up on their feet.

![The five finished morels standing on the bed of the Bambu Lab P3C](/uploads/2027/glowing-morel-mushrooms-on-printer.webp)

## How I made it

I designed them with Claude, using its 3D Builds tool. This is the prompt I started with, trimmed:

> Use the 3D builder to make morel mushrooms. The walls of this print will be thin to allow for the light to come through the center. The center of this should be hollow with a thin wall around it for diffusion. It should be 80-90 mm tall and fit on the base plate. There will be an LED in the base plate that shines through the mushroom.

> The main stem should have thicker walls than the head. The head should have its ruffles about 3-4 mm thick. I would like to see the glow coming from in between the ruffles, and not the ruffles themselves or the stem. The ruffles should be deep. It should look more organic and natural.

> This will be printed using white PLA that allows light to go through about 2-3 mm of plastic. Try to print without supports. Make 5 variations: tall, short, rounded base, etc.

![The five models side by side: tall, round base, classic, crooked and short, each on its hex foot](/uploads/2027/glowing-morel-mushrooms-model.webp)

Those are the models as designed.

## Time-lapse

<iframe width="560" height="315" src="https://www.youtube.com/embed/XT9Ub73xQuw" title="Glowing morel mushrooms video and time-lapse" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

The video shows them lit up first, then the time-lapse of the print.

## What went right

### The glow

It looks beautiful. The colour only comes through the pits in the cap, in between the ruffles, which is what I was looking for.

![The same five morels lit in blue and green, with the ridges dark and the pits glowing](/uploads/2027/glowing-morel-mushrooms-lit-green.webp)

### The caps

The top looks pretty good, and it looks very organic and natural. The tall, skinny one is probably the least good-looking of the five, but it still doesn't look bad at all.

## What went wrong

### The base is too thick

The base is definitely too thick, and it used too much plastic. Here are two of the models cut in half, with the plastic in orange.

![Two of the morel models cut in half: thin skin in the pits of the cap, thick orange walls around a narrow straight tube in the stem, and a solid hex foot](/uploads/2027/glowing-morel-mushrooms-cutaway.webp)

The skin in the pits is about 1 mm. The stem walls are mostly 5 to 10 mm, and up to 15 mm on the round one. Some of that is from my prompt, since I asked for a stem with thicker walls than the head.

### The infill setting didn't take

I set the infill to 10%, but the file has 100% saved on each mushroom and they printed at that. They came out almost solid, which is a big part of why they're so heavy.

### The light goes up a straight tube

Right now the LED shines up a straight tube about 14 mm wide before it gets to the cap. It should be a cone shape coming out of the LED, so the most light gets into the head.

### There are some layer lines

You can see layer lines on a couple of them, mostly because they were printed in layers instead of as a vase. They're perfectly fine and not much of an issue.

## What I'd change next time

- Thin down the whole object, the walls as well as the base.
- Make the base less deep.
- Print at 10% infill, and check the setting on each mushroom before printing.
- Make the inside of the base a cone that opens up from the LED into the head.
