---
title: "Petal Wall - the first full print"
date: 2026-12-19 12:00:00
slug: petal-wall-first-print
categories:
  - Projects
tags:
  - 3d-printing
  - led
  - art
  - flowers
excerpt: "Notes from printing and assembling the first 19-petal LED succulent wall: what worked, what didn't, and the fixes planned for the generator."
header:
  teaser: /uploads/2026/petal-wall-first-print-lit.webp
---
[Project page](/projects/2026-petal-wall/) - [Editor](https://blog.abluestar.com/3d-wall-art/) - [GitHub repo](https://github.com/funvill/3d-wall-art) - [Issue #1](https://github.com/funvill/3d-wall-art/issues/1)

I printed every part of a full wall, put it together and plugged in the LEDs. It works, it lights up, and it looks like a succulent. It also showed me seven things to change.

![The first printed wall on my desk: 19 white agave-leaf petals on black hex bases, lit from underneath in green, blue, pink and red](/uploads/2026/petal-wall-first-print-lit.webp)

## What I printed

The design came from version **1.0.8** of the editor, on December 14, 2026. **[Open this exact design in the editor](https://blog.abluestar.com/3d-wall-art/#v=1.0.8&rings=2&tipCurl=0.3&extraReach=0&numbers=false&seed=0)**.

- Hex outline, 2 rings: 19 bases and 19 petal pieces. The centre piece is a cluster of six small petals.
- Agave leaf, tip curl 0.3, extra reach 0, seed 0.
- Numbers on bases turned off, so all 19 bases are the same part.
- Everything else at its default. Bases in black, petals in white.

That's about 26 cm across and roughly 880 g of plastic. I used small zip ties to join the bases instead of the 42 M3 bolts and nuts the order sheet asks for.

## What went right

The LED mount. Each base holds one 12 mm square LED pixel from behind, and its tabs clip through a 12.2 mm hole. They snap in really nicely. That size came from the LED gauge in the test pack, so the test pack paid for itself.

The rest of it went together too. The editor found no clashes, every part printed, and with the lights on the glow comes out from under each petal the way I hoped.

![The front of the bases before the petals go on: an LED dome in the middle of each hex and the pin holes around it, with one white filament pin poking through near the middle](/uploads/2026/petal-wall-first-print-bases-front.webp)

## What went wrong

### Too many small bases

Nineteen separate bases means nineteen prints to clean up and a lot of joints. The bases could be printed as a few larger pieces instead. The whole wall is about 257 × 223 mm, a little too big for a 250 × 210 mm bed, but a cluster of seven fits. The zip ties worked fine as joiners, which is worth knowing.

![The back of the bases joined with small white zip ties at the joints, before the LEDs went in](/uploads/2026/petal-wall-first-print-zip-ties.webp)

What I'm planning to try: drop the printed plate from the bases and use one flat cut sheet as the back, with an LED hole and pin holes for every base. The bases become hex rings glued or clipped to it. No warping, no joints, no bolts. Printing the bases in clusters is the fallback.

### Pins fall through

Since 1.0.7 each petal sits on three pins cut from 1.75 mm filament. The holes in the bases go right through, on purpose, so a pin cut too long just pokes out the back. The trouble is a loose pin drops straight through, and then you can't tell if the petal is really pinned. You can see one poking out of the front of the bases in the picture above. The order sheet does say to glue the pins into the petals first, but it's easy to miss.

What I'm planning to try: put the pins in the base instead, standing up out of holes with a floor. You can see all three before the petal goes on. A single printed layer across the bottom of each hole is the smaller change.

### The IDs are hidden

Every petal has its number cut under its foot. Once it's on its base you can't see it, so finding out which petal is which means pulling them off again.

What I'm planning to try: use the full-size petal map as a sorting mat. Put each petal on its spot on the paper as it comes off the printer, then move them to the wall in that layout. With petal types (below), any petal of a type fits any spot with its letter, so there's much less to keep track of.

### Tips that don't match

The tips of the petals are all slightly different at the very point. The leaf outline narrows to nothing, so the last few layers are thinner than the nozzle, and the slicer handles them a little differently every time. A rounded tip, or one that ends at a fixed thickness, would print the same on every petal.

### No room for the wire

The base barely fits the LED. With 16 mm deep bases there's nowhere to put the spare cable between LEDs, so it ended up looped across the back.

![The back of the finished wall: the LED string looping from base to base, with the spare cable between pixels piled across the bases](/uploads/2026/petal-wall-first-print-led-wiring.webp)

What I'm planning to try: keep the spare cable behind the panel instead of inside the bases. The French cleat already holds the wall 10 to 12 mm off the wall for wiring, so a few clips on the back of the bases could hold the loops. Deeper bases (20 to 24 mm) are the other option, and an LED string with the right spacing would remove the spare cable completely.

### Every petal printed on its own

There only seemed to be two styles of petal on the outside ring, the ones that point at a face of the hexagon and the ones that point at a corner. So why print all 19 separately? The answer was the deliberate random variation: every petal got a slightly different length, tilt and turn, so no two were the same.

This one is already fixed. Version **1.0.9** adds a **Variation** setting. At 1, the default, nothing changes and old links still build the same wall. At 0, petals that come out the same are grouped into types. Each type is one file with a count, the type's letter is cut under its foot, and the petal map shows the letter in every spot. My wall goes from 19 petal files to four: A ×1, b ×6, C ×6 and d ×6. Here's [the same wall with petal types](https://blog.abluestar.com/3d-wall-art/#v=1.0.9&rings=2&tipCurl=0.3&extraReach=0&numbers=false&variation=0&seed=0).

The trade-off is that six identical petals in a ring look more regular than the carved ones. A few variants per type could bring some of that back.

## Next

The base is the next big change: how the bases join, how they hold the pins, and where the cable goes are all the same part. Once that's decided I'll print a second wall with petal types and see how much faster it is.

All seven notes, with the research and every option, are in [issue #1](https://github.com/funvill/3d-wall-art/issues/1).
