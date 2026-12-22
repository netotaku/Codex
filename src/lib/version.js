import { execFileSync } from "node:child_process";
function revision() {
  if (/^[a-f0-9]{40}$/i.test(process.env.COMMIT_REF || ""))
    return process.env.COMMIT_REF;
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}
export const commit = revision();
