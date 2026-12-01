---
title: "(2026) Owlbum"
date: 2026-11-30 00:00:00
slug: 2026-owlbum
categories:
  - Projects
tags:
  - photo
  - code
  - ai
excerpt: "A free, open-source photo browser for Windows and Linux that opens a folder as it is, with stars, edits, sized copies and optional local AI tagging."
header:
  teaser: /uploads/2026/owlbum-overview.webp
toc: false
---
> A photo browser for the folders you already have.

## Overview

![Owlbum with a folder of six workshop photos: the grid on the left with stars and scores, a large preview of two ceramic mugs in the middle, and the photo's details on the right, including a description and keywords](/uploads/2026/owlbum-overview.webp)

Owlbum is a desktop program for going through a folder of photos and picking out the ones worth keeping. It runs on Windows and Linux, it's free, and it's open source under the MIT licence.

Website: [blog.abluestar.com/Owlbum](https://blog.abluestar.com/Owlbum/). Source: [github.com/funvill/Owlbum](https://github.com/funvill/Owlbum).

## Why I built it

After a trip, or when I empty my phone or the card from my camera, I end up with a folder of a few hundred photos. Most of them are near-duplicates or misses. I want to go through that folder quickly, keep the good ones, fix a few, and move on.

The photo viewer that comes with Windows shows one photo at a time, and there's no way to mark the good ones as you go. Photo library programs can do all of this, but they want to import everything into their own collection first, and I don't want a library. I want my folders to stay where they are, named the way I named them. I couldn't find a program that sat between the two, so I started building one.

The other need was uploading. I post a lot of photos to [iNaturalist](https://www.inaturalist.org/), which has a 20 MB limit per photo. My camera makes 32 MB files, so every upload meant a trip through another program to shrink it first.

## What it does

Owlbum opens a folder as it is. Nothing is imported, copied or renamed. Stars, hides and edits are saved in a small `.owlbum` folder inside the folder you opened, so if you move the folder to another drive or computer they go with it.

The window shows the thumbnail grid, a large preview and the photo's details side by side, and every step has a key. F stars a photo, H hides it, and the arrow keys move to the next one. A hidden photo stays on disk; it's just out of the way. Bursts of near-identical shots fold into one tile with a count.

![The score card for a starred photo of a clay bust: focus, subject focus, exposure, contrast, colour, composition, size and star each add points, for a total of 104](/uploads/2026/owlbum-keepers.webp)

Each photo also gets a score from its focus, exposure, contrast, colour and size. Sorting by score puts the strongest photos at the top, which is a good place to start when a folder has 400 photos in it. The score card shows what each part added, so you can see why a blurry photo scored low.

Press E to edit. There are presets, crop and straighten, light and colour sliders, levels and a tone curve. Edits are stored in the album and the photo file stays as it was. If you do save an edit into the file, the original goes to the Recycle Bin or Trash first.

![The Save copies of 6 photos dialog: changed copies with edits applied, made smaller to 2048 pixels on the longest side, each kept under 20 MB, JPEG quality 90, with Remove location only chosen under Metadata](/uploads/2026/owlbum-save-copies.webp)

Save as writes copies of the selected photos into a folder. You can set the longest side in pixels and a largest file size, choose whether your edits are included, and remove the location or all of the metadata. This is the iNaturalist fix: I select the photos, set the limit to 20 MB, and the copies come out under it while the originals stay untouched.

It also reads RAW files from most Canon, Nikon, Sony, Fujifilm, Olympus and Panasonic cameras, plays most videos, and puts photos that have a location on a map.

There's no account and photos are never uploaded anywhere. Owlbum only uses the network when you ask it to (map pictures from OpenStreetMap, downloading a tagging model) and to check GitHub for a new version once a day, which you can turn off.

## Tagging with local AI

![A search for the word face shows three of six photos, none with face in the file name](/uploads/2026/owlbum-search.webp)

Owlbum can look at each photo and write down what's in it, so you can search a folder for "mug" or "face" even when the file is called `PXL_20261122_234050111.jpg`. This is optional and off until you turn it on in Settings.

The models run on your own computer with [ONNX Runtime](https://onnxruntime.ai/). The only time anything is downloaded is when you pick a model in Settings, and the photos themselves never leave the computer. The built-in choices are:

- Florence-2 writes a sentence about each photo and lists the objects in it, such as "shelf ×2".
- CLIP picks keywords from a list of 564 words, and it powers search by meaning, so a search can find photos that match what you mean even when the word isn't in any tag.
- Species uses a model you find on [Hugging Face](https://huggingface.co/) from inside Owlbum. A bird classifier works, and so does BioCLIP, which names birds and insects from a list of about 31,000 species. This is the part I wanted most for my iNaturalist photos.

The smallest pair of models is about 430 MB to download, once. Describing a photo takes about 6 seconds on a six-core desktop and longer on older computers. It runs in the background while you work, starting with the photos you're looking at.

The next version changes how tagging is set up. The three fixed parts become a list of "taggers" that you build yourself. Each tagger has a name, a model and a method: Describe (a sentence and objects), Classify (an image classifier with its own labels), or Match words (a CLIP-style model against a word list you give it, such as "receipt, whiteboard, screenshot"). Each tagger will get its own section in the photo's details, and you'll be able to search one tagger by name, for example `species:"great blue heron"`. The tagger list in Settings is already on the main branch. The per-tagger sections and search are being built now, and after that comes a Local program method, where Owlbum hands the photo to a program on your own computer, such as a vision model running in Ollama, and reads back the answer. That keeps the same rule: nothing goes to someone else's server.

## How it was built

Owlbum is written in Rust with a React interface, using Tauri. Most of the code was written by Claude agents working from a written specification, which is in the [docs folder](https://github.com/funvill/Owlbum/tree/main/docs) of the repo. I try each test build, and my feedback goes into a GitHub issue that the agents work through before the next build. The build started on November 25, 2026, and the first public beta came out three days later.

## Getting it

The current release is 0.2.2, a beta. Download it from the [releases page on GitHub](https://github.com/funvill/Owlbum/releases).

- Windows 10 or 11 (64-bit): download `Owlbum_0.2.2_x64-setup.exe` and run it. It installs for your user and doesn't need administrator rights.
- Ubuntu 22.04, Debian 12 or newer: download the `.deb`.
- Other Linux distributions: download the `.AppImage`, make it executable, then run it.

The Windows installer isn't code-signed yet, so the first time you run it Windows SmartScreen says "Windows protected your PC" and that the publisher is unknown. Choose **More info**, then **Run anyway**. Only do this for the installer from the Owlbum releases page. After that, Owlbum checks for updates itself, and it refuses any update that doesn't carry the project's signature.

There's no macOS version and no phone app.

The [Owlbum website](https://blog.abluestar.com/Owlbum/) has more screenshots and the full list of what it opens. If something breaks or you want something changed, open an [issue on GitHub](https://github.com/funvill/Owlbum/issues) or choose Give feedback in the app's More menu.
