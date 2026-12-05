// Builds the example gallery photos from unedited camera JPEGs.
//
// Each example is resized to 2560px on the long edge and saved as WebP with
// placeholder XMP (title, description, keywords, rating), so the examples
// exercise the same metadata a real Owlbum export would carry.
//
// The repo is public, so the camera EXIF is NOT copied as-is. Only date,
// camera, lens and exposure settings are written back, and GPS is rounded to
// about 1 km (location:approximate) or left out entirely (location:hidden).
// Serial numbers, maker notes and exact coordinates never reach the repo.
//
// Usage: node scripts/gallery-example.mjs "C:/Users/funvill/Downloads/for-website"

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import exifReader from 'exif-reader';

const SOURCE_DIR = process.argv[2];
const OUT_DIR = path.resolve('src/gallery/photos');

if (!SOURCE_DIR) {
  console.error('Usage: node scripts/gallery-example.mjs <folder of source JPEGs>');
  process.exit(1);
}

// Examples are unedited shots; round every location to about 1 km.
const APPROX = 'location:approximate';

const EXAMPLES = [
  { src: 'DSC08054.JPG', slug: 'example-01-douglas-squirrel', title: 'Douglas squirrel', description: 'A Douglas squirrel stops mid-snack and looks straight at the camera.', keywords: ['mammals', APPROX], rating: 5 },
  { src: 'DSC06215.JPG', slug: 'example-02-sandhill-cranes', title: 'Sandhill cranes', description: 'A pair of sandhill cranes wading in the shallows.', keywords: ['birds', APPROX], rating: 4 },
  { src: 'DSC04708.JPG', slug: 'example-03-black-capped-chickadee', title: 'Black-capped chickadee', description: 'A chickadee perched among bare spring branches.', keywords: ['birds', APPROX], rating: 4 },
  { src: 'DSC05405.JPG', slug: 'example-04-osprey-nest', title: 'Osprey coming in to the nest', description: 'An osprey lands on its nest platform. The location is hidden to protect the nest.', keywords: ['birds', 'location:hidden'], rating: 5 },
  { src: 'DSC09393.JPG', slug: 'example-05-honeybee', title: 'Honeybee on a sage flower', description: 'A honeybee climbing into a white and red flower.', keywords: ['bugs', 'plants', APPROX], rating: 3 },
  { src: 'DSC09836.JPG', slug: 'example-06-orb-weaver', title: 'Orb weaver spider', description: 'A cross orb weaver waiting in the middle of its web.', keywords: ['bugs', APPROX], rating: 4 },
  { src: 'DSC00009.JPG', slug: 'example-07-great-blue-heron', title: 'Great blue heron', description: 'A great blue heron standing still beside a dock.', keywords: ['birds', APPROX], rating: 3 },
  { src: 'DSC00264.JPG', slug: 'example-08-mandarin-duck', title: 'Mandarin duck', description: 'A male mandarin duck resting on a log at the water\'s edge.', keywords: ['birds', APPROX], rating: 5 },
  { src: 'DSC00860.JPG', slug: 'example-09-mushroom-cluster', title: 'Mushrooms in a stump', description: 'A cluster of orange mushrooms growing out of a rotting stump.', keywords: ['fungi', APPROX], rating: 4 },
  { src: 'DSC01113.JPG', slug: 'example-10-forest-mushrooms', title: 'Forest mushrooms', description: 'Pale mushrooms growing from the side of an old log.', keywords: ['fungi', APPROX], rating: 3 },
  { src: 'DSC00872.JPG', slug: 'example-11-golden-mushrooms', title: 'Golden mushrooms', description: 'A dense clump of golden mushrooms on the forest floor.', keywords: ['fungi', APPROX], rating: 4 },
  { src: 'DSC04012.JPG', slug: 'example-12-night-heron', title: 'Black-crowned night heron', description: 'A black-crowned night heron at dusk.', keywords: ['birds', APPROX], rating: 4 },
  { src: 'DSC05157.JPG', slug: 'example-13-total-eclipse', title: 'Total solar eclipse', description: 'The sun\'s corona during totality, April 2024.', keywords: ['sky', APPROX], rating: 5 },
  { src: 'DSC05594.JPG', slug: 'example-14-vermilion-flycatcher', title: 'Vermilion flycatcher', description: 'A vermilion flycatcher on a bare branch.', keywords: ['birds', APPROX], rating: 5 },
  { src: 'DSC05729.JPG', slug: 'example-15-swallowtail-on-thistle', title: 'Swallowtail on a thistle', description: 'A pipevine swallowtail feeding on a thistle flower.', keywords: ['bugs', 'plants', APPROX], rating: 4 },
  { src: 'DSC07037.JPG', slug: 'example-16-grand-canyon', title: 'Grand Canyon in the evening', description: 'Evening light across the Grand Canyon.', keywords: ['landscapes', APPROX], rating: 4 },
  { src: 'DSC02868.JPG', slug: 'example-17-kinglet-and-berries', title: 'Kinglet among the berries', description: 'A small songbird in a holly bush full of red berries.', keywords: ['birds', 'plants', APPROX], rating: 3 },
  { src: 'PXL_20251019_230409387.jpg', slug: 'example-18-forest-light', title: 'Light through the forest', description: 'Late afternoon sun breaking through tall trees.', keywords: ['landscapes', 'plants', APPROX], rating: 4 }
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildXmp({ title, description, keywords, rating }) {
  const subjects = keywords.map((k) => `<rdf:li>${escapeXml(k)}</rdf:li>`).join('');
  return [
    '<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?>',
    '<x:xmpmeta xmlns:x="adobe:ns:meta/">',
    '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">',
    '<rdf:Description rdf:about=""',
    ' xmlns:dc="http://purl.org/dc/elements/1.1/"',
    ' xmlns:xmp="http://ns.adobe.com/xap/1.0/"',
    ` xmp:Rating="${rating}">`,
    `<dc:title><rdf:Alt><rdf:li xml:lang="x-default">${escapeXml(title)}</rdf:li></rdf:Alt></dc:title>`,
    `<dc:description><rdf:Alt><rdf:li xml:lang="x-default">${escapeXml(description)}</rdf:li></rdf:Alt></dc:description>`,
    `<dc:subject><rdf:Bag>${subjects}</rdf:Bag></dc:subject>`,
    '</rdf:Description>',
    '</rdf:RDF>',
    '</x:xmpmeta>',
    '<?xpacket end="w"?>'
  ].join('');
}

function rational(value, scale = 1) {
  return `${Math.round(value * scale)}/${scale}`;
}

function exifDateString(date) {
  // exif-reader gives wall-clock time as a UTC Date; write it back the same way.
  const iso = date.toISOString();
  return `${iso.slice(0, 10).replace(/-/g, ':')} ${iso.slice(11, 19)}`;
}

function dmsRational(decimal) {
  // Work in hundredths of a second so rounding can't produce "60 seconds".
  const hundredths = Math.round(Math.abs(decimal) * 360000);
  const deg = Math.floor(hundredths / 360000);
  const min = Math.floor((hundredths % 360000) / 6000);
  const sec = hundredths % 6000;
  return `${deg}/1 ${min}/1 ${sec}/100`;
}

function toDecimal(dms, ref) {
  if (!Array.isArray(dms) || dms.length < 3) return null;
  const v = dms[0] + dms[1] / 60 + dms[2] / 3600;
  return ref === 'S' || ref === 'W' ? -v : v;
}

// Only the fields the gallery shows, with privacy applied to GPS.
function safeExif(sourceExif, keywords) {
  const e = sourceExif ? exifReader(sourceExif) : {};
  const image = e.Image ?? {};
  const photo = e.Photo ?? {};
  const gps = e.GPSInfo ?? {};
  const IFD0 = {};
  const IFD2 = {};
  if (image.Make) IFD0.Make = String(image.Make).trim();
  if (image.Model) IFD0.Model = String(image.Model).trim();
  if (photo.DateTimeOriginal instanceof Date) IFD2.DateTimeOriginal = exifDateString(photo.DateTimeOriginal);
  if (photo.LensModel) IFD2.LensModel = String(photo.LensModel).trim();
  if (photo.FocalLength) IFD2.FocalLength = rational(photo.FocalLength, 10);
  if (photo.FNumber) IFD2.FNumber = rational(photo.FNumber, 10);
  if (photo.ExposureTime) IFD2.ExposureTime = photo.ExposureTime >= 1 ? rational(photo.ExposureTime, 10) : `1/${Math.round(1 / photo.ExposureTime)}`;
  const iso = Array.isArray(photo.ISOSpeedRatings) ? photo.ISOSpeedRatings[0] : photo.ISOSpeedRatings;
  if (iso) IFD2.ISOSpeedRatings = String(iso);
  const result = { IFD0, IFD2 };
  const lat = toDecimal(gps.GPSLatitude, gps.GPSLatitudeRef);
  const lon = toDecimal(gps.GPSLongitude, gps.GPSLongitudeRef);
  if (lat !== null && lon !== null && !keywords.includes('location:hidden')) {
    const round = (v) => Math.round(v * 100) / 100; // about 1 km
    const rlat = round(lat);
    const rlon = round(lon);
    result.IFD3 = {
      GPSLatitudeRef: rlat < 0 ? 'S' : 'N',
      GPSLatitude: dmsRational(rlat),
      GPSLongitudeRef: rlon < 0 ? 'W' : 'E',
      GPSLongitude: dmsRational(rlon)
    };
  }
  return result;
}

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const example of EXAMPLES) {
  const input = path.join(SOURCE_DIR, example.src);
  const output = path.join(OUT_DIR, `${example.slug}.webp`);
  const source = await sharp(input).metadata();
  await sharp(input)
    .rotate()
    .resize({ width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true })
    .withExif(safeExif(source.exif, example.keywords))
    .withXmp(buildXmp(example))
    .webp({ quality: 85 })
    .toFile(output);
  const { size } = fs.statSync(output);
  console.log(`${example.slug}.webp  ${(size / 1024).toFixed(0)} KB`);
}
