---
title: "(2026) The Flower Shop"
date: 2026-12-07 00:00:00
slug: flower-shop-game
categories:
  - Projects
tags:
  - web-game
  - web
  - code
  - ai
  - art
  - flowers
  - story
excerpt: "A short browser game about a flower seller who picks six flowers each morning and sells them to eight villagers each afternoon, for five days."
header:
  teaser: /uploads/2026/flower-shop-game-meadow-day-1.webp
toc: false
---
> A small, short game about a flower seller who comes to town.

## Overview

![The village meadow on the first morning: green grass full of flowers, three cottages, an apple tree, a pond with a frog, the flower cart, and villagers standing outside their homes, one of them saying she moved here for the light and the colour](/uploads/2026/flower-shop-game-meadow-day-1.webp)

The Flower Shop is a small browser game. You are a flower seller with a cart, and you have five days in a village. Each morning you walk through the meadow and pick six flowers. Each afternoon eight villagers line up at your cart. Every one of them has a name and something to say, and they are all very happy to see you. You only have six flowers, so two of them always go without.

**[Play The Flower Shop](https://blog.abluestar.com/flower-shop-game/)**. It runs in the browser on a phone or a computer with nothing to install. Click or tap to walk and to pick a flower. The arrow keys and Space work too.

![The afternoon queue on the first day: the seller beside her cart full of flowers, and six villagers lined up along the street holding the things they brought, with two cats on a doorstep behind them](/uploads/2026/flower-shop-game-cart-day-1.webp)

The villagers thank you and give you small gifts for the flowers. Later in the week they bring the things they care about most. In the meadow they stand by their homes and talk, Lucy flies her kite, Peter's bees go between his hives and the flowers, and there's a frog in the pond that croaks if you poke it. The town changes a little every night.

![The same meadow on the fourth morning, gone grey: bare trees, boarded windows, a dry pond, holes where flowers were picked, and a few flowers still standing](/uploads/2026/flower-shop-game-meadow-day-4.webp)

After the fifth day there's a book of the flowers you picked, pressed, with the reason each person gave for wanting one. Then the villagers wave you off and you can go to the next town, where the same eight people start a fresh day one. The towns repeat, so the game never ends.

![The villagers waving as the seller pulls her packed-up cart out of the grey town](/uploads/2026/flower-shop-game-leaving.webp)

## How it was made

There's no score, no counter and no instructions on screen. The only words are the title, the button to start, the names, and what the villagers say.

The Flower Shop is a static [Vite](https://vite.dev/) and TypeScript site drawn on a plain 2D canvas, with HTML laid over it for the text and buttons. It has no runtime dependencies. Progress is saved in the browser after every flower picked and every flower sold. The art was generated with Gemini and the game was built with Claude.

Source: [github.com/funvill/flower-shop-game](https://github.com/funvill/flower-shop-game)
