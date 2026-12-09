// Build-time gallery data: reads every WebP in src/gallery/photos/, turns its
// metadata into a record (see gallery-meta.ts) and adds the image URLs.
//
// Each photo is served as exactly two files:
// - full: the committed WebP itself, byte for byte, so its EXIF and XMP stay
//   in the file people view and download. It is also the link-preview image.
// - thumb: one 800px grid image made by Astro (Astro's resizer drops metadata).

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { CATEGORIES, DEFAULT_CATEGORY_ICON, parsePhotoMeta, photoAlt, photoSizeProblems, type Category, type PhotoRecord } from './gallery-meta';

export { CATEGORIES, DEFAULT_CATEGORY_ICON };
export type { Category };

export type GalleryPhoto = PhotoRecord & {
  thumb: string; // 800px grid image, no metadata
  full: string; // the original WebP, metadata intact; lightbox and link previews
  fullWidth: number;
  fullHeight: number;
  month: string | null; // 'YYYY-MM'
  alt: string; // the description, shortened (photoAlt)
};

const modules = import.meta.glob<{ default: ImageMetadata }>('/src/gallery/photos/*.webp', { eager: true });

let cache: Promise<GalleryPhoto[]> | undefined;

const THUMB_WIDTH = 800;

async function buildPhoto(key: string, image: ImageMetadata): Promise<GalleryPhoto> {
  const file = path.basename(key);
  const filePath = path.join(process.cwd(), key);
  const raw = await sharp(filePath).metadata();
  // Warn about an oversized file (the lightbox serves it as it is).
  const tooBig = photoSizeProblems(fs.statSync(filePath).size, raw.width ?? image.width, raw.height ?? image.height);
  if (tooBig.length) {
    console.warn(`[gallery] ${file} ${tooBig.join(' and ')}. Export it smaller (about 2560px, WebP).`);
  }
  const record = parsePhotoMeta(file, { width: raw.width ?? image.width, height: raw.height ?? image.height, exif: raw.exif, xmp: raw.xmp }, CATEGORIES);

  const thumb = await getImage({ src: image, width: Math.min(THUMB_WIDTH, image.width), format: 'webp', quality: 80 });

  const missing: string[] = [];
  if (!record.hasTitle) missing.push('title');
  if (!record.description) missing.push('comment');
  if (record.categories.length === 0) missing.push('category');
  if (!record.date) missing.push('date');
  if (missing.length) console.warn(`[gallery] ${file} has no ${missing.join(', ')}`);

  return {
    ...record,
    thumb: thumb.src,
    full: image.src,
    fullWidth: image.width,
    fullHeight: image.height,
    month: record.date ? record.date.slice(0, 7) : null,
    alt: photoAlt(record.title, record.description)
  };
}

// All photos, newest first (undated last).
export function getGalleryPhotos(): Promise<GalleryPhoto[]> {
  cache ??= Promise.all(Object.entries(modules).map(([key, mod]) => buildPhoto(key, mod.default))).then((photos) =>
    photos.sort((a, b) => {
      if (a.date && b.date) return b.date.localeCompare(a.date);
      if (a.date) return -1;
      if (b.date) return 1;
      return a.title.localeCompare(b.title);
    })
  );
  return cache;
}

export function monthLabel(month: string, style: 'long' | 'short' = 'long'): string {
  const [y, m] = month.split('-').map(Number);
  const name = new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-CA', { month: style, timeZone: 'UTC' });
  return style === 'long' ? `${name} ${y}` : name;
}

export function dateLabel(date: string): string {
  const [y, m, d] = date.slice(0, 10).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
