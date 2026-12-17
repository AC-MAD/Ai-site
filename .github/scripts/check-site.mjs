// Static site check for GitHub Pages repos (no build step).
// Fails on: broken local links/assets, file:/// links, href="#" dead links,
// JS errors on load, serious/critical axe-core (WCAG 2 A/AA) violations at 360px,
// horizontal overflow at 360px. External requests are blocked (offline, deterministic).
// Usage: node .github/scripts/check-site.mjs [--skip=dir1,dir2] [--allow-dead=N]
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const skip = (args.skip || "").split(",").filter(Boolean).concat(["node_modules", ".git", ".github"]);
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name), rel = path.relative(ROOT, p);
    if (skip.some((s) => rel === s || rel.startsWith(s + path.sep))) return [];
    if (e.isDirectory()) return htmlFiles(p);
    return e.name.endsWith(".html") && fs.statSync(p).size > 10 ? [p] : [];
  });
}

const files = htmlFiles(ROOT);
const browser = await chromium.launch();
let failures = 0;
for (const file of files) {
  const rel = path.relative(ROOT, file), problems = [];
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 120)));
  await page.route(/^https?:/, (r) => r.abort());
  await page.goto("file://" + file, { waitUntil: "load" });
  await page.waitForTimeout(400);
  let info;
  try {
    info = await page.evaluate(() => ({
      // links that are not rendered (hidden) are ignored for the dead-link check
      refs: [...document.querySelectorAll("a[href],link[href],script[src],img[src]")]
        .filter((e) => e.tagName !== "A" || e.getClientRects().length > 0)
        .map((e) => e.getAttribute("href") || e.getAttribute("src")),
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    }));
  } catch (e) {
    console.log("FAIL " + rel + "\n       - page scripts broke the checker (built-ins overridden?): " + e.message.split("\n")[0]);
    failures++; await page.close(); continue;
  }
  for (const ref of info.refs) {
    if (!ref) continue;
    if (ref.startsWith("file:")) { problems.push("file:// link: " + ref.slice(0, 80)); continue; }
    if (ref === "#") { problems.push('dead link href="#"'); continue; }
    if (/^(https?:|mailto:|tel:|data:|javascript:|#|\/\/)/.test(ref) || ref.startsWith("/")) continue;
    const target = path.join(path.dirname(file), decodeURIComponent(ref.split("#")[0].split("?")[0]));
    if (!fs.existsSync(target)) problems.push("missing local file: " + ref);
  }
  if (info.overflow) problems.push("horizontal overflow at 360px");
  if (errors.length) problems.push("JS errors: " + [...new Set(errors)].join(" | "));
  await page.addScriptTag({ content: AXE });
  const axe = await page.evaluate(async () => (await window.axe.run({ runOnly: ["wcag2a", "wcag2aa"] })).violations
    .filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id} (${v.nodes.length})`));
  if (axe.length) problems.push("axe: " + axe.join(", "));
  await page.close();
  console.log((problems.length ? "FAIL " : "ok   ") + rel + (problems.length ? "\n       - " + problems.join("\n       - ") : ""));
  failures += problems.length ? 1 : 0;
}
await browser.close();
console.log(`\n${files.length} page(s), ${failures} with problems`);
process.exit(failures ? 1 : 0);
