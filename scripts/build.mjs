// Only ship named static entry points and public resource types.
import { cpSync, readdirSync, rmSync, mkdirSync } from "node:fs";
import { join } from "node:path";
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
rmSync(output, { recursive: true, force: true });
mkdirSync(output);
for (const name of files) cpSync(join(root, "app", name), join(output, name));
console.log(files.length + " static files built.");
