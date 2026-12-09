import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import sharp from 'sharp';
import { parsePhotoMeta, CATEGORIES, slugFromFile, readableSlug, photoSizeProblems, photoAlt, lensName, MAX_ALT_LENGTH, MAX_PHOTO_BYTES, MAX_PHOTO_EDGE } from '../src/lib/gallery-meta.ts';

const PHOTOS = path.resolve('src/gallery/photos');
// Two former placeholder exports, kept as known-good samples of an
// approximate location (mandarin duck) and a hidden one (osprey nest).
const FIXTURES = path.resolve('tests/fixtures');

function xmp(inner: string, attrs = ''): Buffer {
  return Buffer.from(
    '<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/">' +
      '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">' +
      '<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmp="http://ns.adobe.com/xap/1.0/"' +
      ' xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"' +
      `${attrs}>${inner}</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>`
  );
}

async function realMeta(file: string, dir = FIXTURES) {
  const m = await sharp(path.join(dir, file)).metadata();
  return { width: m.width!, height: m.height!, exif: m.exif, xmp: m.xmp };
}

test('slugs come from the file name', () => {
  assert.equal(slugFromFile('Great Blue_Heron.WEBP'), 'great-blue-heron');
  assert.equal(slugFromFile('DSC00009.webp'), 'dsc00009');
  assert.equal(readableSlug('great-blue-heron'), 'Great blue heron');
});

test('reads the full contract from a real example photo', async () => {
  const r = parsePhotoMeta('example-08-mandarin-duck.webp', await realMeta('example-08-mandarin-duck.webp'), CATEGORIES);
  assert.equal(r.slug, 'example-08-mandarin-duck');
  assert.equal(r.title, 'Mandarin duck');
  assert.match(r.description ?? '', /mandarin duck resting/);
  assert.deepEqual(r.categories, ['birds']);
  assert.equal(r.date, '2021-10-04T15:50:30');
  assert.equal(r.rating, 5);
  assert.equal(r.approximate, true);
  // 49°14'32.417"N 122°56'7.513"W rounded to 2 decimals
  assert.equal(r.lat, 49.24);
  assert.equal(r.lon, -122.94);
  assert.equal(r.camera, 'Sony ILCE-6400');
  assert.match(r.lens ?? '', /150-600mm/);
  assert.equal(r.settings, '435 mm · f/6.3 · 1/1000 s · ISO 640');
  assert.equal(r.width, 2560);
});

test('location:hidden removes coordinates and the place name', async () => {
  const r = parsePhotoMeta('example-04-osprey-nest.webp', await realMeta('example-04-osprey-nest.webp'), CATEGORIES);
  assert.equal(r.lat, null);
  assert.equal(r.lon, null);
  assert.equal(r.locationName, null);
  assert.equal(r.hidden, true);
  assert.deepEqual(r.categories, ['birds']);
});

test('a photo with no metadata falls back to the slug and stays safe', () => {
  const r = parsePhotoMeta('quiet-pond.webp', { width: 800, height: 600 }, CATEGORIES);
  assert.equal(r.title, 'Quiet pond');
  assert.equal(r.hasTitle, false);
  assert.equal(r.description, null);
  assert.deepEqual(r.categories, []);
  assert.equal(r.date, null);
  assert.equal(r.lat, null);
  assert.equal(r.rating, 0);
  assert.equal(r.settings, null);
});

test('rating, location name and exact coordinates come through without privacy keywords', () => {
  const meta = {
    width: 100,
    height: 100,
    xmp: xmp(
      '<dc:title><rdf:Alt><rdf:li xml:lang="x-default">Fern &amp; moss</rdf:li></rdf:Alt></dc:title>' +
        '<dc:subject><rdf:Bag><rdf:li>plants</rdf:li><rdf:li>green</rdf:li><rdf:li>Fungi</rdf:li></rdf:Bag></dc:subject>' +
        '<photoshop:City>Squamish</photoshop:City><photoshop:Country>Canada</photoshop:Country>' +
        '<photoshop:DateCreated>2024-06-01T09:15:00</photoshop:DateCreated>',
      ' xmp:Rating="3"'
    )
  };
  const r = parsePhotoMeta('fern.webp', meta, CATEGORIES);
  assert.equal(r.title, 'Fern & moss');
  assert.equal(r.hasTitle, true);
  // unknown keyword "green" ignored; category match is case-insensitive; order follows CATEGORIES
  assert.deepEqual(r.categories, ['fungi', 'plants']);
  assert.equal(r.locationName, 'Squamish, Canada');
  assert.equal(r.rating, 3);
  assert.equal(r.date, '2024-06-01T09:15:00');
});

test('a metadata title that matches the file name still counts as a title', () => {
  // Owlbum names each file after its title, so the two often match.
  const meta = { width: 1, height: 1, xmp: xmp('<dc:title><rdf:Alt><rdf:li xml:lang="x-default">Young sparrow in dry grass</rdf:li></rdf:Alt></dc:title>') };
  const r = parsePhotoMeta('young-sparrow-in-dry-grass.webp', meta, CATEGORIES);
  assert.equal(r.title, 'Young sparrow in dry grass');
  assert.equal(r.hasTitle, true);
});

test('a single keyword (not a list) still counts', () => {
  const meta = { width: 1, height: 1, xmp: xmp('<dc:subject><rdf:Bag><rdf:li>birds</rdf:li></rdf:Bag></dc:subject>') };
  assert.deepEqual(parsePhotoMeta('a.webp', meta, CATEGORIES).categories, ['birds']);
});

test('snakes and turtles go in reptiles', () => {
  const meta = { width: 1, height: 1, xmp: xmp('<dc:subject><rdf:Bag><rdf:li>Reptiles</rdf:li><rdf:li>garter snake</rdf:li></rdf:Bag></dc:subject>') };
  assert.deepEqual(parsePhotoMeta('garter-snake.webp', meta, CATEGORIES).categories, ['reptiles']);
});

// The repo is public, so the committed files themselves must respect the
// privacy keywords, not just the built site.
test('committed photos keep hidden locations out of the file and approximate ones rounded', async () => {
  const fs = await import('node:fs');
  const { default: exifReader } = await import('exif-reader');
  for (const file of fs.readdirSync(PHOTOS).filter((f) => f.endsWith('.webp'))) {
    const meta = await realMeta(file, PHOTOS);
    const record = parsePhotoMeta(file, meta, CATEGORIES);
    const gps = meta.exif ? (exifReader(meta.exif) as { GPSInfo?: Record<string, unknown> }).GPSInfo : undefined;
    const keywords = meta.xmp?.toString() ?? '';
    if (keywords.includes('location:hidden')) {
      assert.equal(gps?.GPSLatitude, undefined, `${file} is location:hidden but its EXIF has GPS`);
    } else if (keywords.includes('location:approximate') && gps?.GPSLatitude) {
      const [d, m, s] = gps.GPSLatitude as number[];
      const decimal = d + m / 60 + s / 3600;
      assert.ok(Math.abs(decimal - Math.round(decimal * 100) / 100) < 1e-6, `${file} is location:approximate but its EXIF GPS is precise`);
      assert.ok(record.lat !== null);
    }
  }
});

test('size limits flag a raw camera file and pass a normal export', () => {
  assert.deepEqual(photoSizeProblems(900 * 1024, 2560, 1707), []);
  assert.deepEqual(photoSizeProblems(MAX_PHOTO_BYTES, MAX_PHOTO_EDGE, 1000), []);
  const raw = photoSizeProblems(30 * 1024 * 1024, 6000, 4000);
  assert.equal(raw.length, 2);
  assert.match(raw[0], /30\.0 MB/);
  assert.match(raw[1], /6000px/);
  assert.equal(photoSizeProblems(10, 3000, 4100).length, 1); // portrait: long edge is the height
});

test('every committed photo is within the size limits', async () => {
  const fs = await import('node:fs');
  for (const file of fs.readdirSync(PHOTOS).filter((f) => f.endsWith('.webp'))) {
    const { width, height } = await realMeta(file, PHOTOS);
    const problems = photoSizeProblems(fs.statSync(path.join(PHOTOS, file)).size, width, height);
    assert.deepEqual(problems, [], `${file} ${problems.join(' and ')}`);
  }
});

test('alt text is the description, falling back to the title', () => {
  assert.equal(photoAlt('Barn owl', 'A barn owl stares straight at the camera.'), 'A barn owl stares straight at the camera.');
  assert.equal(photoAlt('Barn owl', null), 'Barn owl');
  assert.equal(photoAlt('Barn owl', '   '), 'Barn owl');
});

test('long alt text is shortened at a word break', () => {
  const long = 'A great blue heron stands perfectly still in the shallows at low tide, waiting for a fish, while gulls wheel overhead and the light fades over the mountains.';
  const alt = photoAlt('Heron', long);
  assert.equal(MAX_ALT_LENGTH, 125);
  assert.ok(alt.length <= MAX_ALT_LENGTH, `${alt.length} characters`);
  assert.ok(alt.endsWith('…'));
  assert.ok(long.startsWith(alt.slice(0, -1)), 'keeps the start of the description');
  assert.match(alt, /\w…$/, 'cuts at a word, with no trailing space or comma');
  assert.ok(!/\s\S*…$/.test(alt) || long.includes(alt.slice(0, -1) + ' '), 'ends on a whole word');
});

test('lens names drop the product line after a bar', () => {
  assert.equal(lensName('150-600mm F5-6.3 DG OS HSM | Contemporary 015'), '150-600mm F5-6.3 DG OS HSM');
  assert.equal(lensName('FE 50mm F2.8 Macro'), 'FE 50mm F2.8 Macro');
  assert.equal(lensName(null), null);
});
