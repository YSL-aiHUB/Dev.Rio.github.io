import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import CleanCSS from "clean-css";
import { minify as minifyHtml } from "html-minifier-terser";
import JavaScriptObfuscator from "javascript-obfuscator";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(root, "assets"), path.join(output, "assets"), {
  recursive: true
});
await cp(path.join(root, "manifest.json"), path.join(output, "manifest.json"));

const html = await readFile(path.join(root, "index.html"), "utf8");
const minifiedHtml = await minifyHtml(html, {
  collapseWhitespace: true,
  conservativeCollapse: true,
  removeComments: true,
  removeRedundantAttributes: true,
  removeScriptTypeAttributes: true,
  removeStyleLinkTypeAttributes: true,
  useShortDoctype: true,
  minifyCSS: false,
  minifyJS: false
});
await writeFile(path.join(output, "index.html"), minifiedHtml);

const css = await readFile(path.join(root, "style.css"), "utf8");
const minifiedCss = new CleanCSS({ level: 1 }).minify(css);
if (minifiedCss.errors.length > 0) {
  throw new Error(`CSS minification failed: ${minifiedCss.errors.join("; ")}`);
}
for (const warning of minifiedCss.warnings) {
  console.warn(`CSS minification warning: ${warning}`);
}
await writeFile(path.join(output, "style.css"), minifiedCss.styles);

const javascript = await readFile(path.join(root, "script.js"), "utf8");
const obfuscatedJavascript = JavaScriptObfuscator.obfuscate(javascript, {
  compact: true,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  debugProtection: false,
  disableConsoleOutput: false,
  identifierNamesGenerator: "hexadecimal",
  renameGlobals: false,
  selfDefending: false,
  stringArray: true,
  stringArrayEncoding: [],
  stringArrayThreshold: 0.1,
  target: "browser",
  unicodeEscapeSequence: false
}).getObfuscatedCode();
await writeFile(path.join(output, "script.js"), obfuscatedJavascript);

console.log(`Built protected site in ${path.relative(root, output)}/`);
