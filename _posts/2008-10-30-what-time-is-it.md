---
title: "What time is it"
date: 2008-10-30 12:04:00
slug: what-time-is-it
categories:
  - Development
tags:
  - code
  - vancouver
  - web
  - php
excerpt: "A PHP script that auto-generates 79,206 timezone-comparison pages for cities like Vancouver, Paris, and New York."
---
Have you ever ask yourself what is the current time is it in <a href="http://www.abluestar.com/utilities/timezones/zoneinfo/Asia/Hong_Kong">HongKong</a>, <a href="http://www.abluestar.com/utilities/timezones/zoneinfo/America/Vancouver">Vancouver</a>?
I work with people all over this planet, I'm constantly asking myself what time is its where they are?, can I phone them? etc...

So I created this simple PHP script to show the current local time of all the major cites around the world.
<a href="http://www.abluestar.com/utilities/timezones/zoneinfo/">What is the local time in different cities</a>

There is nothing special here, it took me all of an hour to set up the script and anther hour to do the style, mod rewrite, google site map, and google adsence block.

Then I got to thinking, I just created ~600 pages with automatically created content, useful content too. Now that would happen if I make a script the told the difference between two different timezones. With a simple 50 line script I just went from 600 pages up to 79,206 automatically generated pages.

For example:
What is the time difference between <a href="http://www.abluestar.com/utilities/timezones/zoneinfo/Europe/Paris">Paris</a> and <a href="http://www.abluestar.com/utilities/timezones/zoneinfo/America/New_York">New York</a>? <a href="http://www.abluestar.com/utilities/timezones/difference.php?zone1=Europe/Paris&amp;zone2=America/New_York">5 hours ahead</a>

The problem with these pages is that they don't have a lot of content on them, and google treats them as worthless pages. So my next step is to find auto generated content for locations for each of these locatons, about 300 words pre page should do it.

My first thought was to scrape news feeds for content, show an excerpt of the post (first 50 words) on the post and include a link back to the original content.  but that does not provide too much value to the regular readers of the site.

I got few ideas on how to get free content, But none of them are that good, any suggestions?
<ul>
    <li>Flickr image search</li>
    <li>Upcoming events post</li>
    <li>News feed content scraping</li>
    <li>Technorati keyword blog search scraping.</li>
</ul>
