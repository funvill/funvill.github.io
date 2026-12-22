---
title: "Hackspace.ca 2.2: 262 creative spaces, nearest first"
date: 2026-12-20 12:00:00
slug: hackspace-ca-2-2
categories:
  - Projects
tags:
  - hackspace
  - canada
  - web
  - astro
  - maps
excerpt: "Hackspace.ca 2.2 lists 262 creative spaces across Canada, with a nearest-first sort, dark mode and a page for every space, city and province."
header:
  teaser: /uploads/2026/hackspace-ca-2-2-map.webp
---
[hackspace.ca](https://hackspace.ca/) - [GitHub repo](https://github.com/funvill/hackspace.ca) - [Release notes](https://github.com/funvill/hackspace.ca/releases/tag/v2.2.0)

From 2012 to 2025, hackspace.ca was a single `index.html` with a list of about 85 hackerspaces. Version 2.0 rebuilt it as an Astro site with a map, a search box and one markdown file per space. It also widened the scope to any place where people make things together: makerspaces, fab labs, library makerspaces, tool libraries, bike co-ops, darkrooms, and pottery and print studios. That version went up with 217 listings.

Two more releases went out after it, and the site now lists **262 spaces**.

![The hackspace.ca home page: a map of Canada with clusters of spaces, 36 around Vancouver and 63 around Toronto, and rows of tag buttons under it with an icon on each](/uploads/2026/hackspace-ca-2-2-map.webp)

## 45 more spaces

The repo has a `npm run discover` script that looks for creative spaces in OpenStreetMap, Wikidata, fablabs.io and the RCAAQ open data for Quebec, and writes them out as candidates. It doesn't add anything to the site by itself. I go through the candidates and decide what's real, still open, and a fit for the directory. The second run turned up 45 new listings, mostly membership pottery and ceramics studios, bike co-ops and more Quebec centres.

## Nearest to me

The sort menu has a new option, **Nearest to me**. If you let the browser share your location, it lists spaces by distance, grouped into bands like "Within 10 km", with the distance on each card. From downtown Vancouver there are 32 spaces within 10 km.

The screenshot below is also dark mode. It follows your system setting, and there's now a sun and moon button in the header to switch it. Light is the default, the site remembers your choice, and the maps switch to dark tiles to match.

![The list sorted by Nearest to me in dark mode: a Within 10 km heading with 32 spaces, and cards for ICOAAT, The Egg Arts Foundation, Vancouver Tool Library and VPL Inspiration Lab, each showing about 1 km away](/uploads/2026/hackspace-ca-2-2-nearest-dark.webp)

## Smaller changes on the map page

Tags have small emoji icons now, like 🚲 for bike co-ops, 🔥 for welding and 🌙 for public open nights. They make a long row of tags much quicker to scan.

The map and the list stay in sync. Hover a card and its pin gets a ring. Hover a pin and its card gets an outline. Clicking a cluster zooms in and narrows the list to just the spaces in it, which is the fastest way to see what's in a city.

Cards open in place instead of jumping below their neighbours, and close with the ✕ in the corner. An open card has the address, website and social accounts as rows, like "Instagram: instagram.com/makerlabs", a small map, the equipment, and links to report a change or edit the listing on GitHub.

![The MakerLabs card opened in place: tags with icons, the address, website, X, Instagram and Facebook as rows, access, cost, equipment, founded 2013, and a street map with an orange pin on East Cordova Street](/uploads/2026/hackspace-ca-2-2-open-card.webp)

## A page for every space

The single-page map works well for people, but search engines and AI tools only see one page with 262 cards on it. So every space now has its own page at `/spaces/<slug>/`, like [MakerLabs](https://hackspace.ca/spaces/makerlabs/). The page has the details from the card, plus a map with the space as an orange pin and the spaces around it in blue. Click a blue pin to go to that space's page. Below that there's a short "Before you go" list, the nearest spaces with their distances, and other spaces of the same kind in the province.

![The MakerLabs page: breadcrumbs from Canada to British Columbia to Vancouver, the logo and description, tags, a details list, a Before you go section, and a map with MakerLabs in orange and nearby spaces in blue](/uploads/2026/hackspace-ca-2-2-space-page.webp)

There are also pages for each province, like [/bc/](https://hackspace.ca/bc/), and for each city with three or more spaces, like [/bc/vancouver/](https://hackspace.ca/bc/vancouver/). Vancouver has 33, and 8 of them are ceramics studios.

![The Vancouver page: a heading reading Makerspaces and creative spaces in Vancouver, British Columbia, a count of 33 places by kind, and cards for DCTRL, MakerLabs, Malaspina Printmakers and others](/uploads/2026/hackspace-ca-2-2-city-page.webp)

Every page carries schema.org data. Space pages have a Place with the address, coordinates, website, social accounts, cost and equipment. The province and city pages have a list and breadcrumbs, and the home page describes the listings as a Dataset. There's a sitemap with the last-verified date for each space, and an `/llms.txt` file for AI tools. A side effect of the cleanup was taking about 440 KB off the home page, by defining the social icons once instead of in every card.

## Add a space

The listings are all CC0, and the whole set is at [/spaces.json](https://hackspace.ca/spaces.json). If a space near you is missing or out of date, use the [Add a space](https://hackspace.ca/add/) form. You don't need to know GitHub, and every change gets checked by a person before it goes live.
