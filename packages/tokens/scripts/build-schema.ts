import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { writeDtcgJson } from "../src/lib/write-dtcg";

type TokenObject = Record<string, unknown>;

function deepMerge(base: TokenObject, source: TokenObject): TokenObject {
  const output: TokenObject = { ...base };
  for (const [key, value] of Object.entries(source)) {
    const current = output[key];
    if (
      current &&
      value &&
      typeof current === "object" &&
      typeof value === "object" &&
      !Array.isArray(current) &&
      !Array.isArray(value)
    ) {
      output[key] = deepMerge(current as TokenObject, value as TokenObject);
    } else {
      output[key] = value;
    }
  }
  return output;
}

function mergeFolder(folderPath: string): TokenObject {
  return readdirSync(folderPath)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .reduce<TokenObject>((acc, fileName) => {
      const filePath = resolve(folderPath, fileName);
      const parsed = JSON.parse(readFileSync(filePath, "utf8")) as TokenObject;
      return deepMerge(acc, parsed);
    }, {});
}

const rawPath = resolve(process.cwd(), "src/raw");
const semanticPath = resolve(process.cwd(), "src/semantic");
const distPath = resolve(process.cwd(), "dist/tokens.json");

const schema = deepMerge(mergeFolder(rawPath), mergeFolder(semanticPath));
const mergedWithVersion = { $version: "1.0.0", ...schema };

writeDtcgJson(resolve(process.cwd(), "src/tokens.json"), mergedWithVersion);
writeDtcgJson(distPath, mergedWithVersion);
console.log("Merged schema written to src/tokens.json and dist/tokens.json");
