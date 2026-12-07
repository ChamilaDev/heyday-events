#!/usr/bin/env node
// Fills every photo slot with a free stock photo.
//
//   npm run photos                              no key: downloads the hand-picked Pexels photos listed in
//                                               scripts/photo-picks.json (slot id -> Pexels photo ids, best first)
//   PEXELS_API_KEY=...      npm run photos      Pexels API search, if you have a key
//   UNSPLASH_ACCESS_KEY=... npm run photos      Unsplash API, if you have a key
//
//   npm run photos -- --from=<folder>           import photos you downloaded yourself (any source, e.g. the
//                                               Unsplash or Pexels website): name each file <slot-id>.jpg|png|webp
//                                               (ids in src/content/photo-slots.mjs) and optionally add <slot-id>.txt
//                                               with "Photographer | https://photo-page" for the credits.
//
// Keys go in .env.local (git-ignored) or the shell. Slots already in the manifest are skipped.
//   --force                    refetch every slot
//   --only=<id>[,<id>]         refetch these slots
//   --reject=<id>[,<id>]       don't like the current pick? remember it as rejected and fetch the next candidate
// Output: public/images/<slot-id>.<hash>.webp (resized with sharp), src/content/photo-manifest.json, PHOTO-CREDITS.md.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { photoSlots } from "../src/content/photo-slots.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images");
const manifestPath = join(root, "src", "content", "photo-manifest.json");
const creditsPath = join(root, "PHOTO-CREDITS.md");

// Minimal .env.local reader so no dotenv dependency is needed.
const envFile = join(root, ".env.local");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const args = process.argv.slice(2);
const force = args.includes("--force");
const listArg = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3).split(",");
const rejectSlots = listArg("reject") ?? [];
const only = [...(listArg("only") ?? []), ...rejectSlots];
const fromDir = listArg("from")?.join(",");

const pexelsKey = process.env.PEXELS_API_KEY;
const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
const provider = fromDir ? "Local folder" : pexelsKey ? "Pexels API" : unsplashKey ? "Unsplash API" : "Pexels picks";
const UA = { "User-Agent": "heyday-site-build/1.0 (static site photo fetch)" };
const picks = JSON.parse(readFileSync(join(root, "scripts", "photo-picks.json"), "utf8"));

const WIDTH = { landscape: 1800, portrait: 1100, square: 1200 };

/** A file the user downloaded: <slot-id>.<ext> in --from, with optional "Name | URL" credit in <slot-id>.txt. */
function localFile(slotId) {
  const dir = resolve(fromDir);
  const file = readdirSync(dir).find((f) => /\.(jpe?g|png|webp|avif)$/i.test(f) && f.replace(/\.[^.]+$/, "") === slotId);
  if (!file) return [];
  const creditFile = join(dir, `${slotId}.txt`);
  const [author = "", url = ""] = existsSync(creditFile) ? readFileSync(creditFile, "utf8").split("|").map((x) => x.trim()) : [];
  return [{ id: `local-${slotId}-${file}`, file: join(dir, file), alt: "", author: author || "Unknown (add a credit)", authorUrl: url, pageUrl: url, source: "Supplied" }];
}

/** Hand-picked Pexels ids, downloaded from the public Pexels image CDN (no API needed). */
function pickedPexels(slotId) {
  return (picks[slotId] ?? []).map((id) => ({
    id: `pexels-${id}`,
    download: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`,
    alt: "",
    author: `Pexels photo ${id}`,
    authorUrl: `https://www.pexels.com/photo/${id}/`,
    pageUrl: `https://www.pexels.com/photo/${id}/`,
    source: "Pexels",
  }));
}

/**
 * Candidates for a slot, best first.
 * @returns {Promise<{ id: string; download?: string; file?: string; alt: string; author: string; authorUrl: string; pageUrl: string; source: string; track?: string }[]>}
 */
async function search(query, orientation, slotId) {
  if (fromDir) return localFile(slotId);
  if (!pexelsKey && !unsplashKey) return pickedPexels(slotId);
  if (pexelsKey) {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=${orientation}&per_page=15`;
    const res = await fetch(url, { headers: { Authorization: pexelsKey } });
    if (!res.ok) throw new Error(`Pexels ${res.status}: ${await res.text()}`);
    const data = await res.json();
    return data.photos.map((p) => ({
      id: `pexels-${p.id}`,
      download: p.src.original,
      alt: p.alt,
      author: p.photographer,
      authorUrl: p.photographer_url,
      pageUrl: p.url,
      source: "Pexels",
    }));
  }
  const o = orientation === "square" ? "squarish" : orientation;
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=${o}&per_page=15&content_filter=high`;
  const res = await fetch(url, { headers: { Authorization: `Client-ID ${unsplashKey}`, "Accept-Version": "v1" } });
  if (!res.ok) throw new Error(`Unsplash ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.results.map((p) => ({
    id: `unsplash-${p.id}`,
    download: `${p.urls.raw}&w=2400&fm=jpg&q=85`,
    alt: p.alt_description ?? "",
    author: p.user.name,
    authorUrl: `${p.user.links.html}?utm_source=heyday&utm_medium=referral`,
    pageUrl: `${p.links.html}?utm_source=heyday&utm_medium=referral`,
    source: "Unsplash",
    track: p.links.download_location, // Unsplash API guidelines: ping this when a photo is used.
  }));
}

const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
mkdirSync(outDir, { recursive: true });

const rejectsPath = join(root, "scripts", "photo-rejects.json");
const rejects = new Set(existsSync(rejectsPath) ? JSON.parse(readFileSync(rejectsPath, "utf8")) : []);
for (const id of rejectSlots) {
  const slot = photoSlots.find((s) => s.id === id);
  const current = slot && manifest[slot.captions[0]]?.credit?.photoId;
  if (current) rejects.add(current);
}
writeFileSync(rejectsPath, `${JSON.stringify([...rejects].sort(), null, 2)}\n`);

// Don't use the same stock photo twice across slots, or one that was rejected.
const used = new Set(Object.values(manifest).map((e) => e.credit?.photoId));
console.log(`Source: ${provider}\n`);

let fetched = 0;
for (const slot of photoSlots) {
  const have = slot.captions.every((c) => manifest[c]);
  if (only.length ? !only.includes(slot.id) : have && !force && !fromDir) continue;

  for (const c of slot.captions) if (manifest[c]) used.delete(manifest[c].credit?.photoId);

  process.stdout.write(`${slot.id.padEnd(22)} `);
  try {
    const results = await search(slot.query, slot.orientation, slot.id);
    let pick;
    let buf;
    for (const candidate of results.filter((r) => !used.has(r.id) && !rejects.has(r.id))) {
      if (candidate.file) buf = readFileSync(candidate.file);
      else {
        const img = await fetch(candidate.download, { headers: UA });
        if (!img.ok) continue; // removed or renamed upstream: try the next candidate
        buf = Buffer.from(await img.arrayBuffer());
      }
      pick = candidate;
      break;
    }
    if (!pick || !buf) {
      console.log(fromDir ? "no file in folder, skipped" : "no usable candidate, skipped");
      continue;
    }
    const webp = await sharp(buf).rotate().resize({ width: WIDTH[slot.orientation], withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
    // Content hash in the name: a swapped photo gets a new URL, so browser and CDN caches never show the old one.
    const file = `${slot.id}.${createHash("sha1").update(webp).digest("hex").slice(0, 8)}.webp`;
    for (const old of readdirSync(outDir)) if (old.startsWith(`${slot.id}.`) && old !== file) rmSync(join(outDir, old));
    writeFileSync(join(outDir, file), webp);
    if (pick.track) await fetch(pick.track, { headers: { Authorization: `Client-ID ${unsplashKey}` } }).catch(() => {});

    used.add(pick.id);
    const entry = {
      src: `/images/${file}`,
      alt: pick.alt || slot.captions[0],
      ...(slot.position ? { position: slot.position } : {}),
      credit: { photoId: pick.id, author: pick.author, authorUrl: pick.authorUrl, pageUrl: pick.pageUrl, source: pick.source },
    };
    for (const c of slot.captions) manifest[c] = entry;
    fetched++;
    console.log(`${pick.source} · ${pick.author}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.log(`failed: ${message}`);
  }
}

// Stable key order keeps diffs small.
const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);

const seen = new Set();
const rows = [];
for (const slot of photoSlots) {
  const e = manifest[slot.captions[0]];
  if (!e || seen.has(e.credit.photoId)) continue;
  seen.add(e.credit.photoId);
  const link = (text, url) => (url ? `[${text}](${url})` : text);
  rows.push(`| ${slot.captions.join("<br>")} | ${link(e.credit.author, e.credit.authorUrl)} | ${link(e.credit.source, e.credit.pageUrl)} |`);
}
writeFileSync(
  creditsPath,
  `# Photo credits\n\nStock photography used as stand-ins until the studio's own shoots replace them.\nGenerated by \`npm run photos\`; [Pexels](https://www.pexels.com/license/) / [Unsplash](https://unsplash.com/license) licences: free for commercial use, attribution appreciated but not required.\n\n| Slot | Photographer | Source |\n| --- | --- | --- |\n${rows.join("\n")}\n`,
);

console.log(`\n${fetched} slot(s) fetched · ${Object.keys(sorted).length} captions mapped · manifest and PHOTO-CREDITS.md written.`);
