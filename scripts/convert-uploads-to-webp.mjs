// One-off: convert the JPG and PNG files in public/uploads to WebP and point
// every reference in the site's content at the new files.
//
//   node scripts/convert-uploads-to-webp.mjs            convert + rewrite references
//   node scripts/convert-uploads-to-webp.mjs --dry-run  report only, change nothing
//   node scripts/convert-uploads-to-webp.mjs --delete-originals
//                                                       also delete each original
//                                                       that was converted
//
// Rules:
// - JPG becomes lossy WebP (quality 82). PNG is encoded both lossless and lossy
//   (quality 85); lossless wins unless it is over 1.5x the lossy size, so
//   screenshots and diagrams stay crisp.
// - Images are scaled down to at most 2560px wide and 6 megapixels. Tall
//   screenshots keep their width.
// - EXIF rotation is applied to the pixels (WebP output carries no metadata).
// - A file is only converted when the WebP is at least 10% smaller. Otherwise
//   it, and its references, stay as they are.
// - Skipped: animated PNGs, files whose .webp name is already taken.
//
// References are rewritten in _posts, _projects, _flockingai, _pages and src.
// A manifest of what happened goes to scripts/convert-uploads-report.json.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import sharp from 'sharp';

const ROOT = process.cwd();
const UPLOADS = path.join(ROOT, 'public', 'uploads');
const CONTENT_DIRS = ['_posts', '_projects', '_flockingai', '_pages', 'src'];
const TEXT_EXT = /\.(md|markdown|html|astro|ts|js|mjs|json|ya?ml)$/i;
const MAX_WIDTH = 2560;
const MAX_PIXELS = 6_000_000;
const MIN_SAVING = 0.1;
const DRY_RUN = process.argv.includes('--dry-run');
const DELETE_ORIGINALS = process.argv.includes('--delete-originals');

sharp.cache(false);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const toRel = (full) => path.relative(UPLOADS, full).split(path.sep).join('/');
const webpRel = (rel) => rel.replace(/\.(jpe?g|png)$/i, '.webp');

// ---------- plan ----------

const allFiles = walk(UPLOADS);
const existing = new Set(allFiles.map((f) => toRel(f).toLowerCase()));
const images = allFiles.filter((f) => /\.(jpe?g|png)$/i.test(f));

// Two sources that would land on the same .webp name (a.jpg + a.png), or a
// .webp that already exists: leave those alone.
const targetCount = new Map();
for (const f of images) {
  const t = webpRel(toRel(f)).toLowerCase();
  targetCount.set(t, (targetCount.get(t) ?? 0) + 1);
}

async function encode(full) {
  const rel = toRel(full);
  const target = webpRel(rel);
  const before = fs.statSync(full).size;
  if (existing.has(target.toLowerCase())) return { rel, status: 'skipped', reason: 'webp name taken', before };
  if (targetCount.get(target.toLowerCase()) > 1) return { rel, status: 'skipped', reason: 'name collision', before };

  let meta;
  try {
    meta = await sharp(full).metadata();
  } catch (err) {
    return { rel, status: 'skipped', reason: `unreadable: ${err.message}`, before };
  }
  if ((meta.pages ?? 1) > 1) return { rel, status: 'skipped', reason: 'animated', before };

  // Scale by width and area, not the long edge, so a tall full-page
  // screenshot keeps its width (and readable text).
  const pipeline = () => {
    let img = sharp(full, { failOn: 'none' }).rotate();
    const rotated = (meta.orientation ?? 1) >= 5;
    const w = (rotated ? meta.height : meta.width) ?? 0;
    const h = (rotated ? meta.width : meta.height) ?? 0;
    const scale = Math.min(1, MAX_WIDTH / w, Math.sqrt(MAX_PIXELS / (w * h)));
    if (scale < 1) img = img.resize({ width: Math.round(w * scale) });
    return img;
  };

  let buffer;
  let mode;
  try {
    if (/\.png$/i.test(full)) {
      const lossless = await pipeline().webp({ lossless: true, effort: 4 }).toBuffer();
      const lossy = await pipeline().webp({ quality: 85, effort: 4 }).toBuffer();
      if (lossless.length <= lossy.length * 1.5) [buffer, mode] = [lossless, 'lossless'];
      else [buffer, mode] = [lossy, 'lossy'];
    } else {
      buffer = await pipeline().webp({ quality: 82, effort: 4 }).toBuffer();
      mode = 'lossy';
    }
  } catch (err) {
    return { rel, status: 'skipped', reason: `encode failed: ${err.message}`, before };
  }

  if (buffer.length > before * (1 - MIN_SAVING)) return { rel, status: 'kept', reason: 'webp not smaller', before, after: buffer.length };
  if (!DRY_RUN) fs.writeFileSync(path.join(UPLOADS, ...target.split('/')), buffer);
  return { rel, target, status: 'converted', mode, before, after: buffer.length };
}

async function runPool(items, worker, size) {
  const results = new Array(items.length);
  let next = 0;
  let done = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await worker(items[i]);
        done++;
        if (done % 100 === 0) console.log(`  ${done}/${items.length}`);
      }
    })
  );
  return results;
}

console.log(`${images.length} JPG/PNG files in public/uploads${DRY_RUN ? ' (dry run)' : ''}`);
const results = await runPool(images, encode, Math.max(2, os.cpus().length - 1));
const converted = new Map(results.filter((r) => r.status === 'converted').map((r) => [r.rel, r.target]));
const convertedLower = new Map([...converted].map(([rel, target]) => [rel.toLowerCase(), { rel, target }]));

// ---------- rewrite references ----------

// "/public/uploads/x.jpg", "\public\uploads\x.jpg", "{{site.baseurl}}/public/uploads/x.jpg",
// "/uploads/x.jpg". The look-behind keeps other sites' ".../wp-content/uploads/..." out.
const REF = /(?<![\w.-])((?:\{\{\s*site\.baseurl\s*\}\})?(?:[\\/]public)?[\\/]uploads[\\/]+)([^"'()\s<>\]|]+?\.(?:jpe?g|png))(?=[?#"'()\s<>\]|]|$)/gim;

let refsRewritten = 0;
let refsCaseFixed = 0;
const filesChanged = [];
for (const dir of CONTENT_DIRS) {
  const base = path.join(ROOT, dir);
  if (!fs.existsSync(base)) continue;
  for (const file of walk(base)) {
    if (!TEXT_EXT.test(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    const next = text.replace(REF, (match, prefix, rest) => {
      let decoded = rest.replace(/\\/g, '/');
      try { decoded = decodeURIComponent(decoded); } catch { /* keep */ }
      if (converted.has(decoded)) {
        refsRewritten++;
        return prefix + rest.replace(/\.(jpe?g|png)$/i, '.webp');
      }
      const hit = convertedLower.get(decoded.toLowerCase());
      if (!hit) return match;
      // Same file, different letter case: the old link only worked on Windows.
      refsRewritten++;
      refsCaseFixed++;
      const sep = rest.includes('\\') ? '\\' : '/';
      return prefix + hit.target.split('/').map(encodeURIComponent).join(sep);
    });
    if (next !== text) {
      filesChanged.push(path.relative(ROOT, file));
      if (!DRY_RUN) fs.writeFileSync(file, next);
    }
  }
}

if (DELETE_ORIGINALS && !DRY_RUN) {
  for (const rel of converted.keys()) fs.rmSync(path.join(UPLOADS, ...rel.split('/')));
}

// ---------- report ----------

const sum = (list, key) => list.reduce((s, r) => s + (r[key] ?? 0), 0);
const conv = results.filter((r) => r.status === 'converted');
const summary = {
  generatedAt: new Date().toISOString(),
  dryRun: DRY_RUN,
  images: images.length,
  converted: conv.length,
  lossless: conv.filter((r) => r.mode === 'lossless').length,
  kept: results.filter((r) => r.status === 'kept').length,
  skipped: results.filter((r) => r.status === 'skipped').length,
  mbBefore: +(sum(conv, 'before') / 1e6).toFixed(1),
  mbAfter: +(sum(conv, 'after') / 1e6).toFixed(1),
  refsRewritten,
  refsCaseFixed,
  filesChanged: filesChanged.length,
  originalsDeleted: DELETE_ORIGINALS && !DRY_RUN
};
console.log(summary);
for (const r of results.filter((r) => r.status === 'skipped')) console.log(`  skipped ${r.rel}: ${r.reason}`);
fs.writeFileSync(path.join(ROOT, 'scripts', 'convert-uploads-report.json'), JSON.stringify({ summary, results, filesChanged }, null, 2));
