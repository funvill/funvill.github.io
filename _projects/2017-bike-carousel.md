---
title: "(2017) Fairmont Pacific Rim Bike Carousel"
date: 2017-01-01 00:00:00
slug: 2017-bike-carousel
categories:
  - Projects
tags:
  - led
  - fastled
  - code
  - art
  - vancouver
  - video
excerpt: "An electric bike carousel for the Fairmont Pacific Rim hotel in Vancouver, lit by over 5000 addressable LEDs on 18 spokes."
header:
  teaser: /uploads/teaser_2017_FairmontPacificRimBikeCarousel.webp
---
The bike carousel, [Chapel Arts](http://www.chapelarts.com/) have designed for [Fairmont Pacific Rim](http://www.fairmont.com/pacific-rim-vancouver/) hotel, is one-of-a-kind, an endeavour they undertook together in the aim of elevating the storage of bikes into a form of art. The carousel fits perfectly beside the Fairmont Pacific Rim hotel’s entrance, spinning around above the pond outside the entrance, it is as functional as it is beautiful. Made of Mahogany plywood, the carousel was designed, fabricated in-house and installed by Chapel Arts at the Pacific Rim in August 2017, where it will store 18 custom electric BMW bicycles.

[Chapel Arts](http://www.chapelarts.com/), a local woodworking design firm based in East Vancouver that specialises in the creation of unique, one-off designs, typically taking on furniture projects but sometimes special work, if an opportunity for invention presents itself.

This project was sponsored by [Fairmont Pacific Rim](http://www.fairmont.com/pacific-rim-vancouver/) Hotel, [West Bank](http://westbankcorp.com/), and [BMW Canada](http://www.bmw-vancouver.ca/),

<iframe src="https://docs.google.com/presentation/d/e/2PACX-1vSSfAQlDwaPGL0XPGcZLLW5jpSQfVnvrHOe1xnP7N5wDRw3W1o9B5S2ofZeJcREbmiNgJ1MXSaxKEYm/embed?start=false&loop=true&delayms=7000" frameborder="0" width="900" height="569" allowfullscreen="true" mozallowfullscreen="true" webkitallowfullscreen="true"></iframe>

Steven was invited to work on the Fairmont Pacific Rim bike carousel project by Chapel Arts, to help with the lighting.

The project consisted of 18 bike spokes, each with 4 meters of individually addressable LEDs, for a total of over 5000 LEDs. All the LEDs at full brightness consumed 90 Amps at 5 volts or 450 Watts.

The choice to use the [Teency 3.2](https://www.pjrc.com/store/teensy32.html) as the main LED controller was based on the amount of ram, the available GPIO pins and that the board has two available serial ports. The ~5000 LEDs required ~57k of ram to keep the color information in memory all the same time. Having all the color information in ram at the same time made programming the different patterns much easier. This excluded many other development boards. The Teency had 23 easily usedable GPIO pins that allowed us to connect each spoke to a separate GPIO pin. This made it quicker for the Teency to update all the LEDs faster. Two serial ports also came in handy as it allowed us to use one serial port for RS485 Modbus communications with main system PLC controller as well as a debug logging port. The [fastLED library](https://github.com/FastLED/FastLED) was used to create 14 different patterns that slowly rotate through on the bike carousel

<blockquote class="instagram-media" data-instgrm-captioned data-instgrm-version="7" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);"><div style="padding:8px;"> <div style=" background:#F8F8F8; line-height:0; margin-top:40px; padding:50.0% 0; text-align:center; width:100%;"> <div style=" background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAMAAAApWqozAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAMUExURczMzPf399fX1+bm5mzY9AMAAADiSURBVDjLvZXbEsMgCES5/P8/t9FuRVCRmU73JWlzosgSIIZURCjo/ad+EQJJB4Hv8BFt+IDpQoCx1wjOSBFhh2XssxEIYn3ulI/6MNReE07UIWJEv8UEOWDS88LY97kqyTliJKKtuYBbruAyVh5wOHiXmpi5we58Ek028czwyuQdLKPG1Bkb4NnM+VeAnfHqn1k4+GPT6uGQcvu2h2OVuIf/gWUFyy8OWEpdyZSa3aVCqpVoVvzZZ2VTnn2wU8qzVjDDetO90GSy9mVLqtgYSy231MxrY6I2gGqjrTY0L8fxCxfCBbhWrsYYAAAAAElFTkSuQmCC); display:block; height:44px; margin:0 auto -44px; position:relative; top:-22px; width:44px;"></div></div> <p style=" margin:8px 0 0 0; padding:0 4px;"> <a href="https://www.instagram.com/p/BX-Bg_ehB1g/" style=" color:#000; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:normal; line-height:17px; text-decoration:none; word-wrap:break-word;" target="_blank">All the spokes wired up and working, everything is moving only a few small things left to do. #installation #installationart #art #reflection #led #ledporn #colors #🎨 #bike</a></p> <p style=" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; line-height:17px; margin-bottom:0; margin-top:8px; overflow:hidden; padding:8px 0 7px; text-align:center; text-overflow:ellipsis; white-space:nowrap;">A post shared by Steven Smethurst (@funvill) on <time style=" font-family:Arial,sans-serif; font-size:14px; line-height:17px;" datetime="2017-08-19T08:44:28+00:00">Aug 19, 2017 at 1:44am PDT</time></p></div></blockquote>
<script async defer src="//platform.instagram.com/en_US/embeds.js"></script>

<iframe width="560" height="315" src="https://www.youtube.com/embed/4et0B87KrcU" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
