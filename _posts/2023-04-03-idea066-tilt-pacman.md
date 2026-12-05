---
title: "Idea 066 - Tilt Pacman"
date: 2023-04-03 01:06:00
slug: idea066-tilt-pacman
categories:
  - Year of Ideas
tags:
  - led
  - pcb
  - ideas
  - raspberry-pi
  - sensor
  - ai
  - birds
  - video
excerpt: "A one-pixel Pac-Man on an RGB LED matrix, steered by tilting an accelerometer."
---
> This post is part of [the 100 project ideas](/projects/2023-100-ideas/) project. [#The100DayProject](https://www.the100dayproject.org/). I am looking for feedback. <a href='#utterances-comments'>Comment</a> below or DM me via social media <a href="https://instagram.com/funvill" rel="nofollow noopener noreferrer"><i class="fab fa-fw fa-instagram" aria-hidden="true"></i><span class="label">Instagram</span></a>, <a href="https://twitter.com/funvill" rel="nofollow noopener noreferrer"><i class="fab fa-fw fa-twitter" aria-hidden="true"></i><span class="label">Twitter</span></a>.

## One Line Pitch

Use an accelerometer to control pacman on a LED Matrix

## Description

<img src='\public\uploads\2023\pacman.webp' alt="Pac-Man maze glowing blue on a square RGB LED matrix panel with red and white dots" style="float: right; margin: 10px; max-width: 400px; border: 1px solid black; padding: 5px" >Make a 1 pixel version of [Pac-Man](https://en.wikipedia.org/wiki/Pac-Man) on a RGB LED Matrix similar to this project [1-Pixel Pac-Man](https://www.youtube.com/watch?v=xKPRTjCqYnI) from HACKADAY. Instead of a joystick use a [accelerometer](https://en.wikipedia.org/wiki/Accelerometer) where the user controls Pac-Man by tilting the LED Matrix panel in the direction that they want Pac-Man to go.

Information about [Pac-Man’s Ghost AI](https://www.youtube.com/watch?v=ataGotQ7ir8)

The first level should be the same as the original Pac-Man game. After that the maze and the ghosts should be randomized between a bunch of different AI schemes.

The same panel could be used for the [BIG LED Sand Toy – Raspberry Pi RGB LED Matrix](https://www.youtube.com/watch?v=X3Ce89f873Y) as well. Same equipment and sensors are used.

Other games that would work are<img src='\public\uploads\2023\raspberry_pi_hero-loopB.gif' alt="Hands holding a handheld game controller with an RGB LED matrix screen, like the Raspberry Pi LED sand toy" style="float: right; margin: 10px; max-width: 400px; border: 1px solid black; padding: 5px" >

- **Snake**: Use the accelerometer to control the direction of a snake as it moves around the LED matrix, trying to avoid obstacles and collect food.
- **Space Invaders**: Use the accelerometer to move a spaceship left and right as it tries to shoot down alien ships descending from the top of the LED matrix.
- **Pong**: Use the accelerometer to move a paddle up and down as it tries to hit a ball back and forth between two players.
- **Flappy** Bird: Use the accelerometer to control the height of a bird as it flies through a series of obstacles

## Prior art

- [1-Pixel Pac-Man](https://www.youtube.com/watch?v=xKPRTjCqYnI) from HACKADAY.
- [BIG LED Sand Toy – Raspberry Pi RGB LED Matrix](https://www.youtube.com/watch?v=X3Ce89f873Y) [build guide](https://learn.adafruit.com/matrix-led-sand/)

## Market

Retro gaming enthusiasts, hobbyists, and tech-savvy individuals interested in unique DIY projects.
