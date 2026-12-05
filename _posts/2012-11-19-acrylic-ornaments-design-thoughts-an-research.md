---
title: "Acrylic Ornaments - Design thoughts an research"
date: 2012-11-19 01:12:00
slug: acrylic-ornaments-design-thoughts-an-research
categories:
  - Development
tags:
  - paper
  - plastic
  - laser-cut
  - 3d-printing
  - code
excerpt: "Research notes on Koch snowflakes, Processing scripts, and slotted paper designs for the next ornament run."
---
After cutting the last batch of <a href="/acrylic-christmas-ornaments-version-1/">Acrylic Ornaments</a> I thought I would do a bit more research before doing the next run. Ideally I would like to write a program that would take a persons name and generate a unique snowflake for each person. While looking in to generative snow flakes I found a post on  <a href="http://en.wikipedia.org/wiki/Koch_snowflake">Koch Snowflake</a>.
<blockquote>The Koch snowflake (also known as the Koch star and Koch island) is a mathematical curve and one of the earliest fractal curves to have been described. It is based on the Koch curve, which appeared in a 1904 paper titled "On a continuous curve without tangents, constructible from elementary geometry"

<img class="size-full wp-image-2994" title="Von_Koch_curve" src="/public/uploads/2012/11/Von_Koch_curve.gif" alt="Animated diagram of the first step of the Koch snowflake curve, a triangle" width="300" height="312" />Source: <a href="http://en.wikipedia.org/wiki/Koch_snowflake">http://en.wikipedia.org/wiki/Koch_snowflake</a></blockquote>
You can think of it as an additive fractal. Points are added to the system and the system gets more complex with each iteration. A quick google search found an source code for <a href="http://processing.org/">processing</a> that would allow me to <a href="http://processing.org/learning/topics/koch.html">generate the Koch snowflake</a>. I altered the source code to output to a .PDF then edit the image in <a href="http://inkscape.org/">inkscape</a>.  There okay but still not what I am looking for.

<img class="alignnone size-full wp-image-2995" title="Kock_snowflake_v1" src="/public/uploads/2012/11/Kock_snowflake_v1.webp" alt="Two Koch snowflake shapes in cyan generated from the Processing script" width="400" height="231" />

<a style="color: #ff4b33; line-height: 24px;" href="/public/uploads/2012/11/evilmadscientist.webp"><img class="size-thumbnail wp-image-3010 alignright" title="evilmadscientist" src="/public/uploads/2012/11/evilmadscientist-150x150.webp" alt="Screenshot of the Evil Mad Scientist Processing snowflake generator showing a spiky snowflake" width="150" height="150" /></a>Next I found another processing script by <a href="evilmadscientist.com">Evil Mad Scientist</a> specifically designed for <a href="http://www.evilmadscientist.com/2008/vector-snowflake-application/">making snowflakes for a laser cutter</a>. I played around with it for a while but never got a design that I really liked.

Next I found a <a href="http://www.designlessbetter.com/project/snowflake/applet/snowflake.pde">script</a> that <a href="http://www.designlessbetter.com/blogless/posts/make-snowflake-designs-from-your-familys-names-regifted">generate snowflakes out of peoples names</a> also written in Processing. I played around with it for a while and generated a few different ones. They look interesting but still not what I am looking for.

<img class="size-full wp-image-2997" title="generatorSnowflake" src="/public/uploads/2012/11/generatorSnowflake1.webp" alt="Blue snowflake generated from a family name by the snowflake generator script" width="200" height="222" /><a href="/public/uploads/2012/11/generatorSnowflake2.webp"><img class="alignnone size-full wp-image-3000" title="generatorSnowflake2" src="/public/uploads/2012/11/generatorSnowflake2.webp" alt="Another blue snowflake generated from a name by the snowflake generator script" width="200" height="206" /></a>

<img class="size-full wp-image-3003 alignright" title="4620" src="/public/uploads/2012/11/4620.webp" alt="Red and green paper-craft ornaments with intricate cut-out patterns" width="165" height="200" />Next I started looking in to paper craft snowflakes. I found this interesting design where two slits of paper with can be slotted in to each other to form a more 3 dimensional snow flake. I found this <a href="http://www.joannasheen.com/tuition-advice/christmas-baubles-by-sheila-weaver/">tutorial page</a> with a great example but no files to download.

I found another one on <a href="http://www.thingiverse.com">thingiverse</a> that is meant to be <a href="http://www.thingiverse.com/thing:12034">3d printed</a>, but could easily be converted for the laser cutter.

<img class="size-full wp-image-3006" title="2snowflake" src="/public/uploads/2012/11/2snowflake.webp" alt="White slotted 3D snowflake built from two interlocking pieces" width="195" height="200" />

There was also a few design files on thingiverse for laser cut snowflakes. One of the <a href="http://www.thingiverse.com/thing:5008">nicest ones</a> that I found on the site was a 4 piece one that snaps together. I will definitely be trying this design out next time I get a chance.

<img class="size-full wp-image-3008" title="close-up_display_medium" src="/public/uploads/2012/11/close-up_display_medium.webp" alt="White four-piece laser-cut 3D snowflake from Thingiverse that snaps together" width="202" height="200" />

More research and testing needs to be done
