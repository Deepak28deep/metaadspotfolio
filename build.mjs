import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("index.html", "dist/index.html");
await cp("styles.css", "dist/styles.css");
await cp("script.js", "dist/script.js");
await cp("manus-routes.json", "dist/manus-routes.json");
await cp("assets", "dist/assets", { recursive: true });
console.log("Built static portfolio to dist/");
