---
title: "Idea 006 - Procedurally generated Glowing Mushroom PCB"
date: 2023-02-02 00:06:00
slug: idea006-procedurally-generated-glowing-mushroom-pcb
categories:
  - Year of Ideas
tags:
  - art
  - pcb
  - ideas
  - led
  - jlcpcb
  - code
  - ai
excerpt: "Idea: procedurally generated mushroom art PCBs for the GameOfShrooms art project, with backlit LEDs for a glow."
---
> This post is part of [the 100 project ideas](/projects/2023-100-ideas/) project. [#The100DayProject](https://www.the100dayproject.org/). I am looking for feedback. <a href='#utterances-comments'>Comment</a> below or DM me via social media <a href="https://instagram.com/funvill" rel="nofollow noopener noreferrer"><i class="fab fa-fw fa-instagram" aria-hidden="true"></i><span class="label">Instagram</span></a>, <a href="https://twitter.com/funvill" rel="nofollow noopener noreferrer"><i class="fab fa-fw fa-twitter" aria-hidden="true"></i><span class="label">Twitter</span></a>.

## One Line Pitch

Procedurally generated Art PCB of mushrooms for the [#GameOfShrooms](https://yumfactory.com/gameofshrooms/) art project. Backlit LEDs to add a nice glowing effect.

## ✅ Done

Project files can be found here [GameOfShrooms2023](https://github.com/funvill/GameOfShrooms2023)

- [1 of 5](https://www.instagram.com/p/CtUdeg6NR9p/)
- [2 of 5](https://www.instagram.com/p/CtUg0L1rTg7/)
- [3 of 5](https://www.instagram.com/p/CtUiMAZLwhi/)
- [4 of 5](https://www.instagram.com/p/CtUizqsL69H/)
- 5th was traded with a friend for a copy of her artwork.

## Description

> [Game of Shrooms](https://yumfactory.com/gameofshrooms/) is a once a year world-wide art N seek event created by [Attaboy](https://yumfactory.com/). The next Game of Shrooms happens on June 10th, 2023. On that day, artists from all over the world hide their original mushroom-themed artworks in public places, then they give hints (often on social media) for others to find AND KEEP!

<img src="/public/uploads/2023/edge_glow.webp" alt="Wall light with colored rays of light spreading from its edges, an example of edge glow" style="float: right; margin: 10px; border: 1px solid black; padding: 5px"/> Create a script that will procedurally generate the outline of a mushroom. Fill the front face of the PCB with procedurally generated artistic PCB traces. These traces are not connected to anything and are purely esthetic.  

The back side of the mushroom would have several RGB LEDs. These LEDS are positioned in such a way that when the mushroom is mounted to a wall the light illuminates out the sides to create a glowing effect. The RGB LEDs should be programmable and cycle through a series of patterns.

A sensor could be put on the front to detect if it is day or night. The LED would only glow at night. Kind of like a night light.

Stretch goal would be to make this battery powered.

[How to draw generative NFT Mushrooms with ThreeJS](https://hackernoon.com/how-to-draw-generative-nft-mushrooms-with-threejs) [2](https://ferluht.github.io/2022/02/16/generative-mushrooms.html) has done most of the work on the procedurally generated outline of the mushrooms. I would need to convert his output into a SVG, then use [svg2shenzhen](https://github.com/badgeek/svg2shenzhen) to convert the KiaKad files.

<img src="/public/uploads/2023/art_pcb_traces.webp" alt="Hexagonal pattern of artistic PCB traces in blue" style="margin: 10px; border: 1px solid black; padding: 5px"/>
<img src="/public/uploads/2023/battery_connector.webp" alt="Gold PCB badge with a coin cell battery holder and a jokey 555 timer message" style="margin: 10px; border: 1px solid black; padding: 5px"/>

## Prior art

- [PicoPlanet](https://www.tindie.com/products/bleeptrack/picoplanet/) has a procedurally generated traces for her touch pads on the PicoPlanet

## Market

Art lovers, people who like mushrooms, anyone looking for an interesting night light
