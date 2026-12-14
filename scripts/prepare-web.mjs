import { mkdir, copyFile } from "node:fs/promises";
const files=["index.html","style.css","script.js","manifest.webmanifest","sw.js","app-install.js"];
await mkdir("www/icons",{recursive:true});
for (const file of files) await copyFile(file,`www/${file}`);
await copyFile("icons/chalaak-buddhi.svg","www/icons/chalaak-buddhi.svg");
console.log("Prepared www/ for Capacitor.");
