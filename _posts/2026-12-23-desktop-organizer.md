---
title: "Desktop organizer"
date: 2026-12-23 12:00:00
slug: desktop-organizer
categories:
  - Projects
tags:
  - 3d-printing
  - print-log
  - sensor
  - ai
excerpt: "Notes from the first print of a desk organizer with a seat for an IKEA ALPSTUGA air quality sensor: what worked and what came out loose."
header:
  teaser: /uploads/2026/desktop-organizer-front.webp
---
[Project page](/projects/2026-3d-print-log/) - [Print log](/print-log/) - [Model files](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-23-desktop-organizer)

I printed a desktop organizer that holds my IKEA air quality sensor, a pad of sticky notes and a few pens. The sensor is a bit loose in its seat and the bottom of the print is rough in places. Otherwise I'm pretty happy with it.

![A white 3D-printed desk organizer on a desk by a window, holding three markers, a pad of yellow sticky notes and a white IKEA air quality sensor showing a CO2 reading of 872](/uploads/2026/desktop-organizer-front.webp)

## What I printed

A desk organizer, 148 mm wide and 146 mm deep. The front has a flat tray for a pad of 3 x 3 inch sticky notes and a dish for small things. The back has holes for two Sharpies and three pens that lean forward 30 degrees, a thin slot behind them, and a seat for an [IKEA ALPSTUGA](https://www.ikea.com/ca/en/p/alpstuga-air-quality-sensor-smart-70609396/) air quality sensor. A small second part slides in behind the sensor to hold it in place.

- Printer: Prusa MK3.5
- Filament: PLA, generic, white
- Filament used: 122 g (slicer estimate)
- Print time: 4 h 21 min (slicer estimate)
- Supports: none
- Model files: [organizer and back stop (3MF and STL) on GitHub](https://github.com/funvill/3d-printer-model-log/tree/main/2026-12-23-desktop-organizer)

I printed this before the Bambu printer arrived, so I don't have the real numbers. The filament and time are estimates from slicing the model again in PrusaSlicer with the stock MK3.5 0.20 mm Speed profile, 2 walls and 15% infill. I sliced the real print in OrcaSlicer. Both parts printed on the same plate.

The print in the photos says INK BOIS over the pens. I changed that label to WRITING STICKS afterwards, and the model files are exported from the design as it is now.

## How I made it

I designed it with Claude, using its 3D Builds tool. I described what I wanted, looked at the model it made, and then clicked on parts of the model and left comments on what to change. It took about a dozen rounds over three days. These are parts of the prompts I used, trimmed.

![The 3D model from the front and from the back: a dark grey organizer with a white pill-shaped sensor in its seat, and behind the sensor a small orange part with a smiling face sitting between two rails](/uploads/2026/desktop-organizer-model.webp)

That's the model as designed, from the front and from the back. The orange part is the back stop. I printed everything in white.

The first one:

> I want to 3D print a desktop organizer that holds a stack of Post-it notes flat, some pens, a Sharpie, a USB stick. It should embed the IKEA ALPSTUGA air quality sensor and have a box for some USB dongles and converters. Make some suggestions on other features that this desktop organizer could have.

The first model had the sensor at the front as a plain box, so I sent photos of the real sensor and left comments on the model:

> This should be in the back section. Note this doesn't look like the IKEA device, the IKEA device has a rounded pill-like face.

> I think the holes should be angled forward by 30 degrees instead of straight up and down.

I wasn't sure the sensor's size in the model was right, so I asked for some adjustment in the mount:

> Can this be designed in such a way that it can be used to hold the air sensor in but also allow for some adjustment in case the size is incorrect for the air sensor?

That turned the post behind the sensor into a separate part that slides down two rails. I also asked for this:

> Make this into an easter egg, make it look like something that is only seen if someone looks behind the desktop organizer.

At that point it was 240 mm wide, which was far too large:

> This is far too physically large, find ways to shrink its physical size. Remove the Dongus, shrink the doom pile, remove the USB slots.

And the last one:

> Add a vertical slot behind the pens as deep as the pens will allow.

The settings I can change in the design are the width and depth, the size of the note pad, the pen and Sharpie hole sizes and their lean, the sensor's size and the clearance around it, the height of the lip in front of the sensor, the slope of the back tier and the width of the slot.

## What went right

The little brace in the back, the second part, worked really well for holding the sensor in.

![The back of the white organizer: the sensor's vent grille and USB-C port, with a small printed part with a face on it sitting between two rails and pressing against the sensor](/uploads/2026/desktop-organizer-back.webp)

Apart from the problems below, I'm pretty happy with it.

## What went wrong

### The bottom is rough

The bottom of the print had some print errors. These are mostly down to bed adhesion on the Prusa.

![A close-up of the underside of the print: a long strip where the first layer came out as loose, ragged strings in place of a flat surface, with smaller patches beside it](/uploads/2026/desktop-organizer-bottom.webp)

### The sensor is loose side to side

The sensor is a little bit floaty in the mount. It has too much wiggle room to the left and right.

### The brace lifts the sensor

When the brace holds the sensor in, it pulls the sensor up off the plate, because the feet are at a different angle. That makes the sensor move around a little too much.

## Prior art

- The [IKEA ALPSTUGA](https://www.ikea.com/ca/en/p/alpstuga-air-quality-sensor-smart-70609396/) air quality sensor, which the organizer is built around.

I've seen these kinds of organizers before, and I've seen people use the IKEA sensors. It seemed like a good first test of 3D printing and of the 3D builder in Claude.
