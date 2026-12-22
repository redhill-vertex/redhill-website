// Run the same bilingual copy sync as the GitHub Pages workflow.
import "./sync-copy.mjs";
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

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

// With html_handling disabled, keep .html URLs and serve the home page at /.
writeFileSync(new URL("_redirects", dist), "/ /index.html 200\n");
console.log(`Prepared ${pages.length} HTML pages, assets and robots.txt in dist/`);
