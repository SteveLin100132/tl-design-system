import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

function walk(value: JsonValue, visitor: (node: JsonValue) => void): void {
  visitor(value);
  if (Array.isArray(value)) {
    value.forEach((item) => walk(item, visitor));
    return;
  }
  if (value && typeof value === "object") {
    Object.values(value).forEach((item) => walk(item, visitor));
  }
}

const schemaPath = resolve(process.cwd(), "src/tokens.json");
const schema = JSON.parse(readFileSync(schemaPath, "utf8")) as JsonValue;
const errors: string[] = [];

if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
  errors.push("Schema root must be an object.");
} else {
  const version = (schema as Record<string, JsonValue>).$version;
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) {
    errors.push("$version must be a semver string.");
  }
}

walk(schema, (node) => {
  if (!node || typeof node !== "object" || Array.isArray(node)) {
    return;
  }
  const token = node as Record<string, JsonValue>;
  if (!("$value" in token)) {
    return;
  }
  if (!("$type" in token) || typeof token.$type !== "string") {
    errors.push("Each leaf token must contain $type.");
    return;
  }

  if (typeof token.$value === "string") {
    const value = token.$value.trim();
    if (value.length === 0) {
      errors.push("Token $value must not be empty.");
    }
  }
});

if (errors.length > 0) {
  console.error("Schema validation failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log("Schema validation passed.");
