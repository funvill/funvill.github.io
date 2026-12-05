---
title: "Light painting with Processing"
date: 2010-10-10 13:00:00
slug: light-painting-with-processing
categories:
  - Tips
tags:
  - painting
  - video
  - tutorial
excerpt: "A two-hour Processing.org sketch that does live light painting with a webcam, built for SHHH10 binary beers night."
---
I have always liked <a href="http://en.wikipedia.org/wiki/Light_painting">light panting</a> and <a href="http://www.webdesignerdepot.com/2010/10/100-stunning-demonstrations-of-light-painting/">light graffiti</a>. But there are things that I don't like about it, it takes along time, its process incentive, you can do it live. After searching around the internet I found this video

<object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" width="400" height="225" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,40,0"><param name="allowfullscreen" value="true" /><param name="allowscriptaccess" value="always" /><param name="src" value="http://vimeo.com/moogaloop.swf?clip_id=5966947&amp;server=vimeo.com&amp;show_title=1&amp;show_byline=1&amp;show_portrait=1&amp;color=&amp;fullscreen=1&amp;autoplay=0&amp;loop=0" /><embed type="application/x-shockwave-flash" width="400" height="225" src="http://vimeo.com/moogaloop.swf?clip_id=5966947&amp;server=vimeo.com&amp;show_title=1&amp;show_byline=1&amp;show_portrait=1&amp;color=&amp;fullscreen=1&amp;autoplay=0&amp;loop=0" allowscriptaccess="always" allowfullscreen="true"></embed></object>

<a href="http://vimeo.com/5966947">Visual Performance - Lichtfaktor vs Optix</a> from <a href="http://vimeo.com/visionlabz">Jens Heinen</a> on <a href="http://vimeo.com">Vimeo</a> Live light painting!

The application does not look that difficult to build either. A frame buffer with blending between each frame and a few other special effects. I have been looking for a reason to try out <a href="http://processing.org/">Processing.org</a> and with <a href="http://vancouver.hackspace.ca/wp/2010/10/01/shhh-10/">Super happy hacker house 10</a> (SHHH10) Binary beers night it gave me the perfect opportunity to build it.

After about 2 hours with never touching processing before I end up with this;

<p>
<a href="/public/uploads/2010/10/greenSteven.webp"><img class="alignleft size-medium wp-image-1110" title="greenSteven" src="/public/uploads/2010/10/greenSteven-300x236.webp" alt="Green light painting made in Processing, showing a face and trails" width="300" height="236" /></a><a href="/public/uploads/2010/10/blue.webp"><img class="size-medium wp-image-1111 alignleft" title="blue" src="/public/uploads/2010/10/blue-300x236.webp" alt="Blue Processing light painting made of thick overlapping brush trails" width="300" height="236" /></a><a href="/public/uploads/2010/10/play.webp"><img class="size-medium wp-image-1112 alignleft" title="play" src="/public/uploads/2010/10/play-300x236.webp" alt="Processing light painting test with white trails over a webcam view of a person" width="300" height="236" /></a><a href="/public/uploads/2010/10/greenSteven.webp"></a>
</p>

Not exactly what I was looking for but interesting. You can download the source code here.
<a href='/public/uploads/2010/10/lightest2.txt'>lightest2</a>

Its a work in progress.
