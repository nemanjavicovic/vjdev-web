// Site verification: node tools/check.mjs  (no dependencies)
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const fail = (check, msg) => failures.push(`[${check}] ${msg}`);
const read = (p) => readFileSync(join(root, p), "utf8");

const pages = ["en/index.html", "en/privacy.html", "sr/index.html", "sr/privacy.html"];
const htmlFiles = ["index.html", "404.html", ...pages];
const required = [
  ...htmlFiles,
  "assets/style.css",
  "assets/lang.js",
  "assets/favicon.svg",
  ".nojekyll",
];

// files-exist
for (const f of required) if (!existsSync(join(root, f))) fail("files-exist", `missing ${f}`);

const present = (f) => existsSync(join(root, f));

// relative-links
for (const f of htmlFiles.filter(present)) {
  const html = read(f);
  for (const m of html.matchAll(/\b(?:href|src)="([^"]*)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|#|data:)/.test(url) || url === "") continue;
    if (url.startsWith("/")) {
      fail("relative-links", `${f}: root-absolute link "${url}"`);
      continue;
    }
    const target = resolve(root, dirname(f), url.split(/[?#]/)[0]);
    const rel = relative(root, target);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
    if (!ok) fail("relative-links", `${f}: "${url}" does not resolve (${rel})`);
  }
}

// per-page checks
const counterpart = (f) => (f.startsWith("en/") ? f.replace("en/", "sr/") : f.replace("sr/", "en/"));
for (const f of pages.filter(present)) {
  const html = read(f);
  const lang = f.startsWith("en/") ? "en" : "sr";
  const other = lang === "en" ? "sr" : "en";
  const name = f.split("/")[1];

  if (!new RegExp(`<html[^>]*\\blang="${lang}"`).test(html)) fail("lang-attr", `${f}: expected <html lang="${lang}">`);

  const alt = new RegExp(`<link[^>]*rel="alternate"[^>]*hreflang="${other}"[^>]*href="\\.\\./${other}/${name}"`).test(html) ||
    new RegExp(`<link[^>]*hreflang="${other}"[^>]*href="\\.\\./${other}/${name}"[^>]*rel="alternate"`).test(html);
  if (!alt) fail("hreflang", `${f}: missing alternate hreflang="${other}" to ../${other}/${name}`);

  const sw = html.match(/<a[^>]*data-lang-switch[^>]*>/);
  if (!sw || !sw[0].includes(`href="../${other}/${name}"`)) fail("switcher", `${f}: data-lang-switch must link to ../${other}/${name}`);
  if (counterpart(f) !== `${other}/${name}`) fail("switcher", `${f}: internal counterpart mismatch`);

  for (const needle of ["112295185", "66006999", "Kneza Miloša 43", "nemanja.vicovic@gmail.com"])
    if (!html.includes(needle)) fail("business-details", `${f}: missing "${needle}"`);
}

// title
for (const f of htmlFiles.filter(present)) {
  const t = read(f).match(/<title>([^<]*)<\/title>/);
  if (!t || !t[1].includes("VJDEV")) fail("title", `${f}: <title> must contain VJDEV`);
}

// no-clients (NDA): scan all site files
const scan = (dir) =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const p = dir ? `${dir}/${e.name}` : e.name;
    if (e.isDirectory()) return ["assets", "en", "sr"].includes(e.name) || dir ? scan(p) : [];
    return /\.(html|css|js|svg)$/.test(e.name) ? [p] : [];
  });
// Names live in a git-ignored local file so the public repo never lists clients.
const blockedFile = join(root, "tools", ".blocked-names");
if (!existsSync(blockedFile)) {
  console.warn("WARN: tools/.blocked-names missing, skipping no-clients check");
} else {
  const names = readFileSync(blockedFile, "utf8").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  for (const f of scan("")) {
    const text = read(f).toLowerCase();
    for (const n of names) if (text.includes(n.toLowerCase())) fail("no-clients", `${f}: contains a blocked client name`);
  }
}

if (failures.length) {
  console.error(`FAIL (${failures.length})\n` + failures.join("\n"));
  process.exit(1);
}
console.log("OK: all checks passed");
