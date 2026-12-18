#!/usr/bin/env node
// Record every spoken Thai line in TewThai with ElevenLabs, one mp3 per line.
//
//   node tools/make-audio.mjs --dry                 count lines and characters, no recording
//   node tools/make-audio.mjs                       both voices, all lessons
//   node tools/make-audio.mjs m --lessons 1-11      male voice, lessons 1 to 11 only
//
// Voices: m = Tonce (used when the app is set to ครับ), f = Mali (ค่ะ).
// Reads ELEVENLABS_API_KEY from .env in the project folder (never commit that file).
// Reads the line list from tools/lines.json (made by tools/collect-lines.cjs).
// Writes audio/lines/<m|f>/<id>.mp3 and audio/lines/<m|f>.json ({ "Thai text": "id" }).
// Files that already exist are skipped, so running it again never pays twice.

import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "audio", "lines");
const VOICES = { m: "yq05eeRaHPMGuWTVpqeP", f: "7XW5JhaNn90bnFojQ5DA" };
const MODEL_ID = process.env.MODEL_ID || "eleven_v4";
const FORMAT = "mp3_44100_64";
const CONCURRENCY = 3;

// Must match norm() in js/clips.js.
export const norm = (t) => String(t || "").replace(/\s+/g, " ").trim();
const clipId = (t) => createHash("sha1").update(t).digest("hex").slice(0, 12);
const exists = (p) => access(p).then(() => true, () => false);

async function loadKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  try {
    const env = await readFile(path.join(ROOT, ".env"), "utf8");
    const m = env.match(/^\s*ELEVENLABS_API_KEY\s*=\s*["']?([^"'\r\n]+)/m);
    if (m) return m[1].trim();
  } catch {}
  throw new Error("No ELEVENLABS_API_KEY found. Put ELEVENLABS_API_KEY=... in a file named .env in the project folder.");
}

// A lone short word (e.g. "รถ", "ก้า") read at normal speed comes out clipped and hard to hear,
// so single short words are read slower and steadier ("Take 1", picked by ear on 2026-12-15).
export const isShortWord = (t) => !/\s/.test(t) && t.length <= 4;
const SHORT_WORD = { voice_settings: { speed: 0.8, stability: 0.8 } };

async function tts(key, voice, text) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=${FORMAT}`;
  for (let attempt = 1; attempt <= 5; attempt++) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({ text, model_id: MODEL_ID, language_code: "th", ...(isShortWord(text) ? SHORT_WORD : {}) }),
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    const body = await res.text();
    if ((res.status === 429 || res.status === 409 || res.status >= 500) && attempt < 5) {
      await new Promise((r) => setTimeout(r, 2500 * attempt));
      continue;
    }
    throw new Error(`ElevenLabs ${res.status}: ${body.slice(0, 300)}`);
  }
}

function parseArgs(argv) {
  const o = { voices: ["m", "f"], lessons: null, dry: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "m" || a === "f") o.voices = [a];
    else if (a === "--dry") o.dry = true;
    else if (a === "--lessons") {
      const [x, y] = argv[++i].split("-").map(Number);
      o.lessons = new Set(Array.from({ length: (y ?? x) - x + 1 }, (_, k) => String(x + k)));
    } else throw new Error(`Unknown argument: ${a}`);
  }
  return o;
}

// Lines the voice misreads are recorded from another spelling but kept under their own text.
const SPOKEN = JSON.parse(await readFile(path.join(ROOT, "tools", "spoken-overrides.json"), "utf8"));

async function main() {
  const opt = parseArgs(process.argv.slice(2));
  const lines = JSON.parse(await readFile(path.join(ROOT, "tools", "lines.json"), "utf8"));
  const key = opt.dry ? null : await loadKey();
  for (const v of opt.voices) {
    const texts = [...new Set(Object.entries(lines[v])
      .filter(([k]) => !opt.lessons || opt.lessons.has(k))
      .flatMap(([, a]) => a).map(norm).filter(Boolean))];
    const dir = path.join(OUT, v), mf = path.join(OUT, `${v}.json`);
    await mkdir(dir, { recursive: true });
    const manifest = (await exists(mf)) ? JSON.parse(await readFile(mf, "utf8")) : {};
    const todo = [];
    for (const t of texts) {
      const id = clipId(`${v}|${t}`);
      if (await exists(path.join(dir, `${id}.mp3`))) manifest[t] = id;
      else todo.push([t, id]);
    }
    const chars = todo.reduce((n, [t]) => n + t.length, 0);
    console.log(`${v}: ${texts.length} lines, ${todo.length} to record (${chars} characters)`);
    if (opt.dry || !todo.length) { if (!opt.dry) await writeFile(mf, JSON.stringify(manifest)); continue; }
    let done = 0, failed = 0, i = 0;
    const save = () => writeFile(mf, JSON.stringify(manifest));
    await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
      while (i < todo.length) {
        const [t, id] = todo[i++];
        try {
          await writeFile(path.join(dir, `${id}.mp3`), await tts(key, VOICES[v], SPOKEN[t] || t));
          manifest[t] = id; done++;
          if (done % 25 === 0) { await save(); console.log(`  ${v}: ${done}/${todo.length}`); }
        } catch (e) {
          failed++; console.error(`  failed: ${t} -> ${e.message}`);
          if (/401|quota|credits/i.test(e.message)) throw e;
        }
      }
    }));
    await save();
    console.log(`${v}: recorded ${done}, failed ${failed}`);
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
