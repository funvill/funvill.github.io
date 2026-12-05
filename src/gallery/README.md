# Gallery photos

Everything the [/gallery/](https://blog.abluestar.com/gallery/) page shows comes
from the photo files in [`photos/`](photos/). There are no other files to edit:
the title, comment, categories, date, camera, settings and map location are all
read from metadata inside each WebP. To add a photo, export it from Owlbum as
described below and drop it into `photos/`.

The repository is public and the lightbox serves each file exactly as it is, so
**everything inside the file is public**, including its GPS.

## Export prompt

Copy this into Owlbum (or give it to whoever or whatever does the export):

```text
Export the selected photos for my website gallery.

File
- Format: WebP, lossy, quality 85.
- Size: 2560 px on the long edge. Never enlarge smaller photos.
- Each file must be under 3 MB. Nothing over 4096 px on the long edge.
- Colour: convert to sRGB and embed the profile.
- Rotation: apply it to the pixels (no EXIF orientation flag left to apply).

File name
- Lower-case words joined by hyphens, describing the subject, ending in .webp.
  Example: great-blue-heron-at-dusk.webp
- The name becomes the photo's permanent web address
  (/gallery/great-blue-heron-at-dusk/), so it must be unique and should never
  change after the photo is published.

Metadata to keep (EXIF)
- DateTimeOriginal (when the photo was taken)
- Make and Model (camera)
- LensModel
- FocalLength, FNumber, ExposureTime, ISO
- GPS latitude and longitude, unless the photo is tagged location:hidden

Metadata to write (XMP)
- Title (dc:title): short, plain, sentence case. Example: "Great blue heron"
- Description (dc:description): my comment, one or two sentences.
- Keywords (dc:subject): one or more category keywords, lower case, exactly as
  spelled: birds, mammals, bugs, reptiles, fungi, plants, landscapes, sky.
  Add location:hidden to keep the location off the site and out of the file,
  or location:approximate to show it only to about 1 km.
- Location name (optional): Iptc4xmpCore:Location (place), photoshop:City,
  photoshop:State, photoshop:Country. Shown as "Place, City, State, Country".
- Rating (xmp:Rating, optional): kept in the file, not shown on the site.

Privacy
- For any photo tagged location:hidden, remove all GPS fields from the
  exported file.
- For any photo tagged location:approximate, round the GPS latitude and
  longitude to 2 decimal places (about 1 km) in the exported file.
- Do not include the camera serial number, owner name or maker notes.
```

## Why these settings

| Setting | Why |
| --- | --- |
| WebP, quality 85, 2560 px | The lightbox shows this file directly, on any screen. 2560 px is sharp on large displays and keeps most photos around 0.5 to 1.5 MB. |
| Under 3 MB and 4096 px | The build prints a warning above these limits, and `npm test` fails. Git keeps every committed file forever, so a raw 30 MB export would bloat the repository even after it is deleted. The limits live in `MAX_PHOTO_BYTES` and `MAX_PHOTO_EDGE` in [`src/lib/gallery-meta.ts`](../lib/gallery-meta.ts). |
| sRGB | Browsers assume sRGB. Wide-gamut photos without it look dull. |
| File name | It becomes the slug in `/gallery/<name>/`. Renaming a published photo breaks every link and share to it. |
| EXIF kept | The site shows the date, camera, lens and settings from it, and the original file people download still carries it. |
| Title and description | Without a title the site falls back to the file name; without either the build prints a warning. |

## How the site reads each field

| Shown on the site | Read from (first one found wins) |
| --- | --- |
| Title | XMP `dc:title`, then the first line of EXIF `ImageDescription`, then the file name |
| Comment | XMP `dc:description`, then EXIF `ImageDescription` |
| Categories | XMP `dc:subject` keywords that match a category key (case does not matter) |
| Date (timeline, sort order) | EXIF `DateTimeOriginal`, then XMP `photoshop:DateCreated`, then XMP `xmp:CreateDate` |
| Where | XMP `Iptc4xmpCore:Location`, `photoshop:City`, `photoshop:State`, `photoshop:Country`, joined with commas |
| Map pin | EXIF GPS latitude and longitude |
| Camera | EXIF `Make` and `Model` (for example "Sony ILCE-6400") |
| Lens | EXIF `LensModel` |
| Settings | EXIF `FocalLength`, `FNumber`, `ExposureTime`, `ISOSpeedRatings` (for example "435 mm · f/6.3 · 1/1000 s · ISO 640") |

The categories are listed in `CATEGORIES` in
[`src/lib/gallery-meta.ts`](../lib/gallery-meta.ts). To add one, add it there
and use its key as a keyword. A photo can be in several categories.

## Location keywords

| Keyword | On the site | In the file |
| --- | --- | --- |
| (none) | Exact pin | Exact GPS |
| `location:approximate` | A 1 km circle, "Location is approximate" | GPS must be rounded to 2 decimals |
| `location:hidden` | No map, no place name | No GPS at all |

The site hides or rounds the location on the page either way, but the file is
public too, so the file itself must match. `npm test` checks every photo in
`photos/` and fails if a hidden photo still has GPS or an approximate one has
precise GPS. Use `location:hidden` for nests, dens and rare species.

## Adding photos

1. Export from Owlbum with the prompt above.
2. Copy the files into `src/gallery/photos/`.
3. Run `npm test`. It checks the size limits and the location keywords.
4. Run `npm run dev` and open <http://localhost:4321/gallery/>. The terminal
   prints a `[gallery]` warning for any photo missing a title, comment,
   category or date, or over the size limits.
5. Commit and push. GitHub Pages rebuilds the site.

To check a file's metadata by hand:

```powershell
exiftool -a -G1 -s src/gallery/photos/great-blue-heron-at-dusk.webp
```

## Removing or replacing a photo

Delete the file, or replace it with a new export of the same name to keep its
address.

The original `example-*.webp` placeholders (made by
[`scripts/gallery-example.mjs`](../../scripts/gallery-example.mjs)) were removed
when the first real photos went in. Two of them live on in `tests/fixtures/` as
known samples of an approximate and a hidden location.
