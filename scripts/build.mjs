// Only ship named static entry points and public resource types.
import { cpSync, readdirSync, readFileSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, "dist");
const files = [];
function walk(folder = "") {
  for (const item of readdirSync(join(root, "app", folder), {
    withFileTypes: true,
  })) {
    const name = join(folder, item.name);
    if (item.isSymbolicLink()) throw Error("Unexpected link in app");
    if (item.isDirectory()) {
      if (!["assets", "content", "core", "views"].includes(name))
        throw Error("Unexpected asset folder " + name);
      walk(name);
      continue;
    }
    if (
      ![
        ".nojekyll",
        "index.html",
        "styles.css",
        "app.mjs",
        "assets/OFL.txt",
        "assets/dm-sans.ttf",
        "assets/mark.svg",
        "assets/cover.jpg",
      ].includes(name) &&
      !/^(views|core|content)[/\\][a-z-]+\.(mjs|css)$/.test(name)
    )
      throw Error("Unexpected asset " + name);
    files.push(name);
  }
}
walk();
// Give the entry point and its whole import graph the same release identifier.
// This keeps a returning reader from loading a new view with old scoring rules.
const hash = createHash("sha256");
for (const name of files.sort()) {
  hash.update(name.replaceAll("\\", "/")).update("\0");
  hash.update(readFileSync(join(root, "app", name)));
}
const version = hash.digest("hex").slice(0, 12);
rmSync(output, { recursive: true, force: true });
mkdirSync(output);
for (const name of files) cpSync(join(root, "app", name), join(output, name));
for (const name of files.filter((n) => /\.(html|mjs)$/.test(n))) {
  const path = join(output, name);
  const source = readFileSync(path, "utf8");
  const links = name.endsWith(".html")
    ? /((?:href|src)=")(\.\/[\w./-]+\.(?:css|mjs))"/g
    : /(\bfrom ")(\.{1,2}\/[\w./-]+\.mjs)"/g;
  const content = source.replace(links, (_, prefix, url) => {
    if (!files.includes(join(dirname(name), url)))
      throw Error("Missing asset " + url + " in " + name);
    return prefix + url + "?v=" + version + '"';
  });
  if (content !== source) writeFileSync(path, content);
}
console.log(files.length + " static files built, release " + version);
