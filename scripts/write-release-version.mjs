import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const release = `self.__HARPA_PALAVRA_RELEASE=${JSON.stringify(Date.now().toString())};\n`;
const releaseId = release.match(/"(\d+)"/)?.[1] || "development";
for (const dir of [process.env.NEXT_BUILD_DIR || ".next", "out"]) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "sw-version.js"), release);
}
const worker = readFileSync("public/sw.js", "utf8").replace('importScripts("/sw-version.js")', `importScripts("/sw-version.js?release=${releaseId}")`);
writeFileSync(join("out", "sw.js"), worker);
