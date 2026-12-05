---
title: "Idea 019 - Big Red Button"
date: 2023-02-15 00:19:00
slug: idea019-big-red-button
categories:
  - Year of Ideas
tags:
  - art
  - ideas
  - esp32
  - esp8266
excerpt: "Idea: labeled buttons installed around the city to see which ones people push the most."
---
> This post is part of [the 100 project ideas](/projects/2023-100-ideas/) project. [#The100DayProject](https://www.the100dayproject.org/). I am looking for feedback. <a href='#utterances-comments'>Comment</a> below or DM me via social media <a href="https://instagram.com/funvill" rel="nofollow noopener noreferrer"><i class="fab fa-fw fa-instagram" aria-hidden="true"></i><span class="label">Instagram</span></a>, <a href="https://twitter.com/funvill" rel="nofollow noopener noreferrer"><i class="fab fa-fw fa-twitter" aria-hidden="true"></i><span class="label">Twitter</span></a>.

👉 **Done!** in 2025, I created the [CounterProductive](https://blog.abluestar.com/projects/2025-counterproductive/) project with a big red button in a park.

## One Line Pitch

Create a series of buttons with labels, install them around the city, see what ones get pushed most

## Description

<img src="/public/uploads/2023/big-red-button.webp" alt="Cartoon character peering at a big red button on a table" style="float: right; margin: 10px; max-width: 400px; border: 1px solid black; padding: 5px"/>Are people willing to push a big red button when they don’t know what the button is connected to or the consequences of pushing the button? Does labeling the button with something ominous and not descriptive increase or decrease the change that someone would push the button?

This art project hopes to answer these questions in a creative, playful way.

Create a small button that is attached to an ESP32 (wifi enabled microprocessor), with a battery. When the button is pressed, the ESP32 calls home and increments a number in a database. The button has a label describing the button.

The button will be embedded into some infrastructure around the city near some public wifi or shaws/telus public hotspots. It shouldn’t look official but it shouldn’t be obvious to someone walking past. These buttons should be for people who are either observant or bored looking around.

When the button is pressed either a sound or some indication that the button has been pressed is indicated to the user. The button should timeout preventing people from spamming the button.

The labels should be simple actions but ominous without too much explanation.

- Don’t
- Summon
- ABORT
- LAUNCH
- Launch
- Rocks
- Regrets
- Turn it on
- Turn it off
- Send message
- Force Quit
- Reactor Trip
- Scram Switch
- Pleasure
- Pain
- Hungry?
- Make Rain

A worry is that someone might think that this art project is a bomb 💣 or a threat to people around them and call the police. Need some way of informing people that this is not a threat.

This is based on a project I did in my early 20s. I had a steel enclosure with a 2” red industrial button embedded in it. Above the button there was a label “Destroy humanity”. The box was 8x8x8”. When the button is pressed it logs the amount of times the button has been pressed and makes an industrial buzzing noise. I put it on the table during a party, It was pressed within minutes of me putting it out. After the party I checked the counter and it was pressed more than 300 times over the 6 hour period.

A webpage could be created with a list of the buttons, what the label is, when it was last pressed, and the count of how many times people have pressed the button. We will specifically leave the location out so people have to find them.

## Prior art

- [r/thebutton](https://www.reddit.com/r/thebutton/) - [Article describing this button](https://gizmodo.com/people-got-so-into-this-strange-internet-button-they-ma-1700779699)
- [Lost TV - Pushing the button](https://lostpedia.fandom.com/wiki/Pushing_the_button)
- [Day 100 - ESP8266 IFTTT button](/day-100-esp8266-ifttt-button/)
- [Why We Always Want to Push the Big Red Button](https://gizmodo.com/why-we-always-want-to-push-the-big-red-button-1723914709)
- [TV Tropes - What Does This Button Do?](https://tvtropes.org/pmwiki/pmwiki.php/Main/WhatDoesThisButtonDo)
- [TV Tropes - Don't Touch It, You Idiot!](https://tvtropes.org/pmwiki/pmwiki.php/Main/DontTouchItYouIdiot)

## Market

Art geeks, media, installation artists
