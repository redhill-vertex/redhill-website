// Keep English HTML readable before scripts load and when JavaScript is disabled.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import "../assets/js/i18n.js";

const messages = globalThis.REDHILL_I18N;
const root = new URL("../", import.meta.url);
const check = process.argv.includes("--check");
const placeholders = text => (text.match(/\{\w+\}/g) || []).sort().join();
for (const [key, { en, zh }] of Object.entries(messages)) {
  if (!en?.trim() || !zh?.trim() || placeholders(en) !== placeholders(zh)) {
    throw new Error("Missing translation or mismatched placeholders in " + key);
  }
}

for (const file of readdirSync(root).filter(name => name.endsWith(".html"))) {
  const path = new URL(file, root);
  const html = readFileSync(path, "utf8");
  let count = 0;
  function english(key) {
    const text = messages[key]?.en;
    if (!text) throw new Error(file + " references unknown key " + key);
    count++;
    return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }

  // Mark only leaf text nodes. Attribute markers immediately precede their target.
  const updated = html
    .replace(/( data-i18n="([^"]+)"[^>]*>)[^<]*(?=<\/)/g,
      (_, prefix, key) => prefix + english(key))
    .replace(/( data-i18n-(placeholder|aria-label|content)="([^"]+)"\s+\2=")[^"]*/g,
      (_, prefix, attr, key) => prefix + english(key).replaceAll('"', "&quot;"));
  if (count !== (html.match(/ data-i18n[-=]/g) || []).length) {
    throw new Error("Check text nodes and attribute markers in " + file);
  }
  if (updated === html) continue;
  if (check) {
    console.error("Outdated English fallback in " + file);
    process.exitCode = 1;
  } else {
    writeFileSync(path, updated);
    console.log("Updated " + file);
  }
}
