import { mkdir, writeFile, rm } from "node:fs/promises";
import { liveEnabled } from "../src/lib/welcome/live.mjs";

// Keep both the scheduled and public functions out of ordinary deployments.
const dir = ".netlify/welcome-functions";
await mkdir(dir, { recursive: true });
const wrappers = {
  "weather.ts": 'export {read as default} from "../../src/lib/welcome/server"',
  "refresh-weather.ts":
    'export {refresh as default} from "../../src/lib/welcome/server"\nexport const config = {schedule:"0 * * * *"}',
};
for (const [file, source] of Object.entries(wrappers)) {
  const path = dir + "/" + file;
  if (liveEnabled()) await writeFile(path, source);
  else await rm(path, { force: true });
}
