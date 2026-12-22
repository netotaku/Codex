// Astro emits directory routes. Keep the original static filename for bookmarks.
import { renameSync, rmdirSync } from "node:fs";
const path = "dist/cookbook/cookies.html";
renameSync(path + "/index.html", path + ".tmp");
rmdirSync(path);
renameSync(path + ".tmp", path);
