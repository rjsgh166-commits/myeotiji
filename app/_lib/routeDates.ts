import { execFileSync } from "node:child_process";

// Read only route-owned files. Shared templates cannot reliably date individual translations.
// Ignore shallow-clone boundaries, where Git otherwise reports every file as newly created.
export function routeDates() {
  const dates = new Map<string, string>();
  try {
    const log = execFileSync("git", ["log", "--since=2026-12-15T00:00:00+09:00",
      "--format=@%ct %P", "--name-only", "--no-renames", "--", "app/(korean)"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 8 * 1024 * 1024 });
    let date = "";
    for (const line of log.split("\n")) {
      if (line.startsWith("@")) {
        const [stamp, parent] = line.slice(1).split(" ");
        date = parent ? new Date((Number(stamp) + 32400) * 1000).toISOString().slice(0,10) : "";
        continue;
      }
      if (!date || !line.startsWith("app/(korean)/") || !/\.tsx?$/.test(line)) continue;
      const path = line.slice("app/(korean)".length);
      if (path.includes("[") || path.startsWith("/insights/") || path === "/layout.tsx") continue;
      const key = path.slice(0, path.lastIndexOf("/"));
      if (date > (dates.get(key) ?? "")) dates.set(key, date);
    }
  } catch {
    // Source archives may lack Git history. Preserve the managed content dates.
  }
  return dates;
}
