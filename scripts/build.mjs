// Run the same bilingual copy sync as the GitHub Pages workflow.
import "./sync-copy.mjs";
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const dist = new URL("dist/", root);
const pages = readdirSync(root).filter(name => name.endsWith(".html"));
for (const required of ["index.html", "404.html"]) {
  if (!pages.includes(required)) throw new Error("Missing " + required);
}

// Publish only the public files and discard stale pages from previous builds.
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const name of [...pages, "assets", "robots.txt"]) {
  cpSync(new URL(name, root), new URL(name, dist), { recursive: true });
}

// Keep file URLs in the sources for GitHub Pages and local previews.
// Rewrite quoted page targets in HTML and JS, preserving queries and fragments.
for (const file of [...pages, "assets/js/main.js"]) {
  const target = new URL(file, dist);
  const source = readFileSync(target, "utf8");
  const output = source.replace(/((?:href=|action=|serviceURL\(|: )["'])([\w-]+)\.html(?=["'?#])/g, (match, prefix, name) => {
    if (!pages.includes(name + ".html")) return match;
    return prefix + (name === "index" ? "/" : "/" + name);
  });
  writeFileSync(target, output);
}
console.log(`Prepared ${pages.length} HTML pages, assets and robots.txt in dist/`);
