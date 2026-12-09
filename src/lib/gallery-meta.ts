// Turns the metadata inside a gallery WebP (EXIF + XMP, as read by sharp) into
// a photo record. Pure: no file access, so it can be tested on its own.
//
// The fields read here are the "metadata contract" in
// docs/superpowers/specs/2026-12-04-gallery-design.md.

import exifReader from 'exif-reader';
import { XMLParser } from 'fast-xml-parser';

export type Category = { key: string; name: string; icon?: string };

// Edit this list to change the gallery categories. A photo joins a category
// when one of its keywords (XMP dc:subject) matches the key, ignoring case.
// The order here doesn't matter: the page lists categories by photo count.
// Icons are Lucide names (https://lucide.dev/icons/) as "lucide:<name>", or a
// file in src/icons/ by its bare name. A category without one gets a tag icon.
export const CATEGORIES: Category[] = [
  { key: 'birds', name: 'Birds', icon: 'lucide:bird' },
  { key: 'mammals', name: 'Mammals', icon: 'lucide:squirrel' },
  { key: 'bugs', name: 'Bugs', icon: 'lucide:bug' },
  { key: 'reptiles', name: 'Reptiles', icon: 'lucide:turtle' },
  { key: 'fungi', name: 'Fungi', icon: 'mushroom' },
  { key: 'plants', name: 'Plants and flowers', icon: 'lucide:flower-2' },
  { key: 'landscapes', name: 'Landscapes', icon: 'lucide:mountain' },
  { key: 'sky', name: 'Sky', icon: 'lucide:moon-star' }
];
export const DEFAULT_CATEGORY_ICON = 'lucide:tag';

export const KEYWORD_HIDDEN = 'location:hidden';
export const KEYWORD_APPROXIMATE = 'location:approximate';

// Limits for a committed photo. The lightbox serves the file as it is, and
// git keeps every file forever, so a raw camera export must never get in.
export const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
export const MAX_PHOTO_EDGE = 4096;

// Returns what is wrong with a photo's size, or an empty list.
export function photoSizeProblems(bytes: number, width: number, height: number): string[] {
  const problems: string[] = [];
  if (bytes > MAX_PHOTO_BYTES) problems.push(`is ${(bytes / 1024 / 1024).toFixed(1)} MB (limit ${MAX_PHOTO_BYTES / 1024 / 1024} MB)`);
  const edge = Math.max(width, height);
  if (edge > MAX_PHOTO_EDGE) problems.push(`is ${edge}px on its long edge (limit ${MAX_PHOTO_EDGE}px)`);
  return problems;
}

export type RawMeta = { width: number; height: number; exif?: Buffer; xmp?: Buffer };

export type PhotoRecord = {
  slug: string;
  title: string;
  hasTitle: boolean; // false when the title fell back to the file name
  description: string | null;
  categories: string[];
  date: string | null; // 'YYYY-MM-DDTHH:MM:SS', wall-clock time where the photo was taken
  rating: number; // 0-5
  lat: number | null;
  lon: number | null;
  approximate: boolean;
  hidden: boolean;
  locationName: string | null;
  camera: string | null;
  lens: string | null;
  settings: string | null;
  width: number;
  height: number;
};

export function slugFromFile(file: string): string {
  return file
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function readableSlug(slug: string): string {
  const words = slug.replace(/-/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// Screen readers handle short alt text best, and 125 characters is the usual
// guideline. The description is the owner's own one-sentence comment, which
// already says what the photo shows; the title is the fallback.
export const MAX_ALT_LENGTH = 125;

export function photoAlt(title: string, description: string | null): string {
  const text = description?.replace(/\s+/g, ' ').trim() || title;
  if (text.length <= MAX_ALT_LENGTH) return text;
  const cut = text.slice(0, MAX_ALT_LENGTH); // leaves room: the ellipsis replaces the broken word
  const lastSpace = cut.lastIndexOf(' ');
  const words = lastSpace > 0 ? cut.slice(0, lastSpace) : cut.slice(0, MAX_ALT_LENGTH - 1);
  return words.replace(/[\s,;:.\-–—]+$/, '') + '…';
}

// ---------- XMP ----------

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: true
});

type XmpNode = Record<string, unknown>;

function asArray<T>(value: T | T[] | undefined): T[] {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

function textOf(value: unknown): string | null {
  if (value === undefined || value === null) return null;
  if (typeof value === 'string' || typeof value === 'number') {
    const s = String(value).trim();
    return s === '' ? null : s;
  }
  if (typeof value === 'object') return textOf((value as XmpNode)['#text']);
  return null;
}

// All rdf:Description nodes, wherever they sit.
function xmpDescriptions(xmp: Buffer | undefined): XmpNode[] {
  if (!xmp) return [];
  let doc: XmpNode;
  try {
    doc = xmlParser.parse(xmp.toString('utf8'));
  } catch {
    return [];
  }
  const meta = (doc['x:xmpmeta'] ?? doc) as XmpNode;
  const rdf = (meta['rdf:RDF'] ?? {}) as XmpNode;
  return asArray(rdf['rdf:Description'] as XmpNode | XmpNode[]).filter((d) => d && typeof d === 'object');
}

// A simple property: an attribute (xmp:Rating="4") or an element.
function xmpSimple(descs: XmpNode[], name: string): string | null {
  for (const d of descs) {
    const v = textOf(d[`@${name}`]) ?? textOf(d[name]);
    if (v) return v;
  }
  return null;
}

// A language alternative (dc:title, dc:description): prefer x-default.
function xmpAlt(descs: XmpNode[], name: string): string | null {
  for (const d of descs) {
    const node = d[name];
    if (node === undefined) continue;
    if (typeof node !== 'object') return textOf(node);
    const alt = (node as XmpNode)['rdf:Alt'] as XmpNode | undefined;
    const items = asArray(alt?.['rdf:li'] as unknown);
    const preferred = items.find((li) => typeof li === 'object' && (li as XmpNode)['@xml:lang'] === 'x-default') ?? items[0];
    const v = textOf(preferred);
    if (v) return v;
  }
  return null;
}

// A list (dc:subject): rdf:Bag or rdf:Seq.
function xmpList(descs: XmpNode[], name: string): string[] {
  const out: string[] = [];
  for (const d of descs) {
    const node = d[name];
    if (node === undefined) continue;
    if (typeof node !== 'object') {
      const v = textOf(node);
      if (v) out.push(v);
      continue;
    }
    const container = ((node as XmpNode)['rdf:Bag'] ?? (node as XmpNode)['rdf:Seq']) as XmpNode | undefined;
    for (const li of asArray(container?.['rdf:li'] as unknown)) {
      const v = textOf(li);
      if (v) out.push(v);
    }
  }
  return out;
}

// ---------- EXIF ----------

type Exif = {
  Image?: Record<string, unknown>;
  Photo?: Record<string, unknown>;
  GPSInfo?: Record<string, unknown>;
};

function readExif(exif: Buffer | undefined): Exif {
  if (!exif) return {};
  try {
    return exifReader(exif) as Exif;
  } catch {
    return {};
  }
}

function exifText(value: unknown): string | null {
  return typeof value === 'string' && value.trim() !== '' ? value.replace(/\0/g, '').trim() : null;
}

function exifDate(value: unknown): string | null {
  // exif-reader returns wall-clock time as a UTC Date.
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 19);
  return null;
}

function normaliseDate(value: string | null): string | null {
  if (!value) return null;
  const m = value.match(/^(\d{4})[-:](\d{2})[-:](\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/);
  if (!m) return null;
  return `${m[1]}-${m[2]}-${m[3]}T${m[4] ?? '00'}:${m[5] ?? '00'}:${m[6] ?? '00'}`;
}

function gpsDecimal(dms: unknown, ref: unknown): number | null {
  if (!Array.isArray(dms) || dms.length < 3) return null;
  const [d, m, s] = dms.map(Number);
  if (![d, m, s].every(Number.isFinite)) return null;
  const value = d + m / 60 + s / 3600;
  return ref === 'S' || ref === 'W' ? -value : value;
}

function titleCaseMake(make: string): string {
  return make.charAt(0).toUpperCase() + make.slice(1).toLowerCase();
}

// Sigma adds its product line after a bar: "150-600mm F5-6.3 DG OS HSM | Contemporary 015".
export function lensName(lens: string | null): string | null {
  return lens?.split('|')[0].trim() || null;
}

function cameraName(make: string | null, model: string | null): string | null {
  if (!model) return make;
  if (!make) return model;
  // "NIKON CORPORATION" + "NIKON Z 6_2" -> "NIKON Z 6_2"; "SONY" + "ILCE-6400" -> "Sony ILCE-6400"
  const brand = make.split(/\s+/)[0];
  if (model.toLowerCase().startsWith(brand.toLowerCase())) return model;
  return `${titleCaseMake(brand)} ${model}`;
}

function formatExposure(seconds: number): string {
  if (seconds >= 1) return `${Number(seconds.toFixed(1))} s`;
  return `1/${Math.round(1 / seconds)} s`;
}

function settingsLine(photo: Record<string, unknown>): string | null {
  const parts: string[] = [];
  const focal = Number(photo.FocalLength);
  const fnum = Number(photo.FNumber);
  const exposure = Number(photo.ExposureTime);
  const iso = Number(Array.isArray(photo.ISOSpeedRatings) ? photo.ISOSpeedRatings[0] : photo.ISOSpeedRatings);
  if (focal > 0) parts.push(`${Number(focal.toFixed(1))} mm`);
  if (fnum > 0) parts.push(`f/${Number(fnum.toFixed(1))}`);
  if (exposure > 0) parts.push(formatExposure(exposure));
  if (iso > 0) parts.push(`ISO ${iso}`);
  return parts.length ? parts.join(' · ') : null;
}

// ---------- record ----------

export function parsePhotoMeta(file: string, raw: RawMeta, categories: Category[]): PhotoRecord {
  const slug = slugFromFile(file);
  const descs = xmpDescriptions(raw.xmp);
  const exif = readExif(raw.exif);
  const image = exif.Image ?? {};
  const photo = exif.Photo ?? {};
  const gps = exif.GPSInfo ?? {};

  const imageDescription = exifText(image.ImageDescription);
  // Owlbum names files after their titles, so compare sources, not text.
  const metaTitle = xmpAlt(descs, 'dc:title') ?? (imageDescription?.split('\n')[0].trim() || null);
  const title = metaTitle ?? readableSlug(slug);
  let description = xmpAlt(descs, 'dc:description') ?? imageDescription;
  if (description && description === title) description = null;

  const keywords = xmpList(descs, 'dc:subject').map((k) => k.toLowerCase());
  const keywordSet = new Set(keywords);
  const photoCategories = categories.filter((c) => keywordSet.has(c.key.toLowerCase())).map((c) => c.key);
  const hidden = keywordSet.has(KEYWORD_HIDDEN);
  const approximate = !hidden && keywordSet.has(KEYWORD_APPROXIMATE);

  let lat = gpsDecimal(gps.GPSLatitude, gps.GPSLatitudeRef);
  let lon = gpsDecimal(gps.GPSLongitude, gps.GPSLongitudeRef);
  if (lat === null || lon === null || hidden) {
    lat = null;
    lon = null;
  } else if (approximate) {
    lat = Math.round(lat * 100) / 100;
    lon = Math.round(lon * 100) / 100;
  } else {
    lat = Math.round(lat * 1e5) / 1e5;
    lon = Math.round(lon * 1e5) / 1e5;
  }

  const locationParts = [
    xmpSimple(descs, 'Iptc4xmpCore:Location'),
    xmpSimple(descs, 'photoshop:City'),
    xmpSimple(descs, 'photoshop:State'),
    xmpSimple(descs, 'photoshop:Country')
  ].filter((p): p is string => Boolean(p));
  const locationName = hidden || locationParts.length === 0 ? null : locationParts.join(', ');

  const date =
    exifDate(photo.DateTimeOriginal) ??
    normaliseDate(xmpSimple(descs, 'photoshop:DateCreated')) ??
    normaliseDate(xmpSimple(descs, 'xmp:CreateDate'));

  const ratingValue = Number(xmpSimple(descs, 'xmp:Rating') ?? 0);
  const rating = Number.isFinite(ratingValue) ? Math.max(0, Math.min(5, Math.round(ratingValue))) : 0;

  return {
    slug,
    title,
    hasTitle: metaTitle !== null,
    description,
    categories: photoCategories,
    date,
    rating,
    lat,
    lon,
    approximate,
    hidden,
    locationName,
    camera: cameraName(exifText(image.Make), exifText(image.Model)),
    lens: lensName(exifText(photo.LensModel)),
    settings: settingsLine(photo),
    width: raw.width,
    height: raw.height
  };
}
