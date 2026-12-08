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

![The village meadow on the first morning: green grass full of flowers, three cottages, an apple tree, a pond with a frog, the flower cart, and villagers standing outside their homes, Tom with his fiddle telling Sally he has almost got the hard part](/uploads/2026/flower-shop-game-meadow-day-1.webp)

The Flower Shop is a small browser game. You are a flower seller with a cart, and you have five days in a village. Each morning you walk through the meadow and pick six flowers. Each afternoon eight villagers line up at your cart. Every one of them has a name and something to say, and they are all very happy to see you. You only have six flowers, so two of them always go without.

**[Play The Flower Shop](https://blog.abluestar.com/flower-shop-game/)**. It runs in the browser on a phone or a computer with nothing to install. Click or tap to walk and to pick a flower. The arrow keys and Space work too.

![The afternoon queue on the first day: the seller beside her cart full of flowers, and seven villagers lined up along the street, most holding the small gift they brought (an invitation, a sugar rose, an apple, knitted mittens), two cats on the path behind them, and Lucy asking for a flower for her mom](/uploads/2026/flower-shop-game-cart-day-1.webp)

The villagers thank you and give you small gifts for the flowers. Later in the week they bring the things they care about most. In the meadow they stand by their homes and talk, Lucy flies her kite, Peter's bees go between his hives and the flowers, and there's a frog in the pond that croaks if you poke it. The town changes a little every night. Every flower you pick lets the grey in round where it stood, and every flower still standing holds it back just as far.

![The same meadow on the fourth morning, gone grey: bare trees, boarded windows, a dry pond, holes where flowers were picked, a few flowers still standing with green grass round them, and an old man at a grave saying "Still keeping time, Sara."](/uploads/2026/flower-shop-game-meadow-day-4.webp)

The eight villagers are Lucy, Rose, Tom, Peter, Anne, John, Mary and Sally. Each has a home, a reason to want flowers this week, and two people who go without telling you a little of themselves while you apologise.

After the fifth day there's a book of the flowers you picked, pressed, with the reason each person gave for wanting one. The last page holds a photo of the town as it was on the first day.

![The book at the end: eight pressed flowers on cream pages, each with its name, its botanical name and a handwritten reason such as "for the schoolroom" or "for my daughter's wedding table", two with the treasured thing that was traded for it](/uploads/2026/flower-shop-game-book.webp)

![The last page of the book: a photo of the eight villagers waving outside a cottage in the green meadow on the first day, a ginger cat sitting in front of them](/uploads/2026/flower-shop-game-photo.webp)

Then the villagers wave you off and you can go to the next town, where the same eight people start a fresh day one in a slightly different layout. The towns repeat, so the game never ends.

![The villagers waving as the seller pulls her packed-up cart out of the grey town, Sally calling "We'll miss you. Thank you for everything." and Lucy "Bye, flower lady! Come back soon!"](/uploads/2026/flower-shop-game-leaving.webp)

## How it was made

There's no score, no counter and no instructions on screen. The only words are the title, the button to start, the names, and what the villagers say. The little "i" in the corner opens a panel with a sound switch and the credits, and pauses the game while it's open.

The Flower Shop is a static [Vite](https://vite.dev/) and TypeScript site drawn on a plain 2D canvas, with HTML laid over it for the text and buttons. It has no runtime dependencies. Progress is saved in the browser after every flower picked and every flower sold. The art was generated with Gemini and the game was built with Claude. The birdsong (Silas S. Brown) and the bees (Mysid) are public-domain recordings, and the fiddle tune is a CC0 recording by Endersslay, all from Wikimedia Commons; the wind, the bell, the ticking and the frog are made in code as the game runs. What changed in each version is in the [changelog](https://github.com/funvill/flower-shop-game/blob/main/CHANGELOG.md).

Source: [github.com/funvill/flower-shop-game](https://github.com/funvill/flower-shop-game). The game is licensed [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): you're welcome to share it and remix it with credit, but not for commercial use.
