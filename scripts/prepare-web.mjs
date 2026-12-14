import { mkdir, copyFile } from "node:fs/promises";
const files = ["index.html", "style.css", "script.js", "manifest.webmanifest", "sw.js", "app-install.js"];
await mkdir("www/icons", { recursive: true });
await mkdir("assets", { recursive: true });
for (const file of files) await copyFile(file, `www/${file}`);
await copyFile("icon-only.png", "www/icons/chalaak-buddhi.png");
await copyFile("icon-only.png", "assets/icon-only.png");
await copyFile("adaptive-icon-foreground.png", "assets/icon-foreground.png");
console.log("Prepared web files and original Chalaak Buddhi icon assets.");
