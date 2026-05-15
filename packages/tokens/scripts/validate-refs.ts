import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

function getByPath(root: JsonValue, path: string): JsonValue | undefined {
  return path.split(".").reduce<JsonValue | undefined>((current, key) => {
    if (!current || typeof current !== "object" || Array.isArray(current)) {
      return undefined;
    }
    return (current as Record<string, JsonValue>)[key];
  }, root);
}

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
const refPattern = /^\{([^}]+)\}$/;
const errors: string[] = [];

walk(schema, (node) => {
  if (!node || typeof node !== "object" || Array.isArray(node)) {
    return;
  }
  const token = node as Record<string, JsonValue>;
  const value = token.$value;
  if (typeof value !== "string") {
    return;
  }
  const match = value.match(refPattern);
  if (!match) {
    return;
  }
  const target = getByPath(schema, match[1]);
  if (
    !target ||
    typeof target !== "object" ||
    Array.isArray(target) ||
    !("$value" in target)
  ) {
    errors.push(`Dangling token reference: ${value}`);
  }
});

if (errors.length > 0) {
  console.error("Reference validation failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log("Reference validation passed.");
