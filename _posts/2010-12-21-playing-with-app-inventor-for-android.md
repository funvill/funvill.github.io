---
title: "Playing with app inventor for android"
date: 2010-12-21 00:01:00
slug: playing-with-app-inventor-for-android
categories:
  - Tips
tags:
  - sensor
  - tutorial
  - code
  - review
excerpt: "Building a simple sensor-reading Android app with Google App Inventor, and the features I wish it had."
---
<a href="/public/uploads/2010/12/app_view.webp"><img class="alignright size-full wp-image-1171" title="app_view" src="/public/uploads/2010/12/app_view.webp" alt="Android emulator running a Sensor net app from App Inventor, showing accelerometer and location readings" width="279" height="563" /></a><a href="http://appinventor.googlelabs.com/">App inventor for android</a> was just recently released for everyone to play with. I looked in to it hoping I could create a simple <a href="http://www.everydayfiction.com/">EveryDayFiction</a> feed reader app but it doesn't seem to support <em>Get RSS feed</em> just yet.

So I created a simple sensor reading app that reads all the sensors on the phone and displays them raw to the users. (Note the sensors are all zero because its running in emulation)

The App inventor is a pretty simple programming IDE, it would work great for kits as its simple enough for them to understand and it gets stuff to the screen fast.

A few missing features that I was wishing for while building this app.
<ul>
    <li>Html panel designer - I can do a lot with simple HTML much more then I could with their GUI designer.</li>
    <li>RSS feeds - I really want to get content from 3rd party websites to build social web apps.</li>
    <li>File IO - This might be a bit beyond the scope of this project but I want a way to save the results of this output to a text file for future review. I know they have the SQLiteDB but its not saved as plain text and needs a special application to actually view it.</li>
</ul>
Interesting idea, but I don't see to many people making killer apps with this software.

<a href="/public/uploads/2010/12/blocksEditor.webp"><img class="alignnone size-thumbnail wp-image-1169" title="blocksEditor" src="/public/uploads/2010/12/blocksEditor-150x150.webp" alt="App Inventor blocks editor with connected code blocks" width="150" height="150" /></a>

<a href="/public/uploads/2010/12/Sensors_b001.zip">Download example</a>
