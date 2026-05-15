import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function deepSort(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => deepSort(item));
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, item]) => [key, deepSort(item)]);
    return Object.fromEntries(entries);
  }
  return value;
}

export function writeDtcgJson(filePath: string, data: unknown): void {
  mkdirSync(dirname(filePath), { recursive: true });
  const sorted = deepSort(data);
  writeFileSync(filePath, `${JSON.stringify(sorted, null, 2)}\n`, "utf8");
}
