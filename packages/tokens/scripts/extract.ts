import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { load } from "cheerio";
import postcss from "postcss";
import { mapCssVarToRawPath } from "../src/lib/token-key-map";
import { inferTokenType } from "../src/lib/type-inference";
import { writeDtcgJson } from "../src/lib/write-dtcg";

type TokenLeaf = { $value: string | number; $type: string };
type TokenTree = Record<string, unknown>;

function setByPath(obj: TokenTree, path: string, value: TokenLeaf): void {
  const parts = path.split(".");
  let current: TokenTree = obj;
  for (let index = 0; index < parts.length - 1; index += 1) {
    const key = parts[index];
    if (!current[key] || typeof current[key] !== "object") {
      current[key] = {};
    }
    current = current[key] as TokenTree;
  }
  current[parts[parts.length - 1]] = value;
}

function extractCssVariables(html: string): Map<string, string> {
  const $ = load(html);
  const cssText = $("style")
    .toArray()
    .map((element) => $(element).text())
    .join("\n");

  const root = postcss.parse(cssText);
  const vars = new Map<string, string>();

  root.walkDecls((decl) => {
    if (decl.prop.startsWith("--")) {
      vars.set(decl.prop.trim(), decl.value.trim());
    }
  });

  return vars;
}

function buildRawTokens(vars: Map<string, string>): Record<string, TokenTree> {
  const rawColor: TokenTree = {};
  const rawText: TokenTree = {};
  const rawDimension: TokenTree = {
    spacing: {
      4: { $value: "4px", $type: "dimension" },
      8: { $value: "8px", $type: "dimension" },
      12: { $value: "12px", $type: "dimension" },
      16: { $value: "16px", $type: "dimension" },
      24: { $value: "24px", $type: "dimension" },
      32: { $value: "32px", $type: "dimension" },
      48: { $value: "48px", $type: "dimension" },
      64: { $value: "64px", $type: "dimension" },
    },
  };
  const rawTypography: TokenTree = {
    typography: {
      fontFamily: {
        sans: { $value: '"Inter", sans-serif', $type: "fontFamily" },
        sansTC: { $value: '"Noto Sans TC", sans-serif', $type: "fontFamily" },
      },
      fontSize: {
        xs: { $value: "12px", $type: "dimension" },
        sm: { $value: "14px", $type: "dimension" },
        base: { $value: "18px", $type: "dimension" },
        lg: { $value: "22px", $type: "dimension" },
        xl: { $value: "28px", $type: "dimension" },
        "2xl": { $value: "36px", $type: "dimension" },
        "3xl": { $value: "42px", $type: "dimension" },
        "4xl": { $value: "56px", $type: "dimension" },
      },
      fontWeight: {
        light: { $value: 300, $type: "number" },
        regular: { $value: 400, $type: "number" },
        medium: { $value: 500, $type: "number" },
        semibold: { $value: 600, $type: "number" },
        bold: { $value: 700, $type: "number" },
        extrabold: { $value: 800, $type: "number" },
      },
    },
  };
  const rawGradient: TokenTree = {};
  const rawShadow: TokenTree = {};
  const rawMotion: TokenTree = {
    motion: {
      duration: {
        fast: { $value: "180ms", $type: "duration" },
      },
      easing: {
        default: { $value: "ease", $type: "cubicBezier" },
      },
    },
  };

  for (const [name, value] of vars) {
    const keyPath = mapCssVarToRawPath(name);
    if (!keyPath) {
      continue;
    }
    const token = { $value: value, $type: inferTokenType(value) };

    if (keyPath.startsWith("color.")) {
      const path = keyPath.replace(/^color\./, "");
      setByPath(rawColor, path, token);
      continue;
    }
    if (keyPath.startsWith("dimension.")) {
      const path = keyPath.replace(/^dimension\./, "dimension.");
      setByPath(rawDimension, path, token);
      continue;
    }
    if (keyPath.startsWith("gradient.")) {
      const path = keyPath.replace(/^gradient\./, "gradient.");
      setByPath(rawGradient, path, token);
      continue;
    }
    if (keyPath.startsWith("shadow.")) {
      const path = keyPath.replace(/^shadow\./, "shadow.");
      setByPath(rawShadow, path, token);
    }
  }

  return {
    color: { color: rawColor },
    text: {
      color: {
        text: rawColor.text ?? {},
        surface: rawColor.surface ?? {},
        semantic: rawColor.semantic ?? {},
      },
    },
    dimension: rawDimension,
    typography: rawTypography,
    gradient: rawGradient,
    shadow: rawShadow,
    motion: rawMotion,
  };
}

function buildSemanticTokens(): Record<string, TokenTree> {
  return {
    color: {
      color: {
        brand: {
          primary: { $value: "{color.orange.o500}", $type: "color" },
          primaryLight: { $value: "{color.orange.o400}", $type: "color" },
          primaryDark: { $value: "{color.orange.o600}", $type: "color" },
          secondary: { $value: "{color.blue.b500}", $type: "color" },
          secondaryLight: { $value: "{color.blue.b400}", $type: "color" },
          secondaryDark: { $value: "{color.blue.b600}", $type: "color" },
        },
        text: {
          default: { $value: "{color.text.t1}", $type: "color" },
          muted: { $value: "{color.text.t2}", $type: "color" },
          subtle: { $value: "{color.text.t3}", $type: "color" },
          inverted: { $value: "{color.text.tw}", $type: "color" },
        },
        surface: {
          page: { $value: "{color.surface.background}", $type: "color" },
          elevated: { $value: "{color.surface.card}", $type: "color" },
          sunken: { $value: "{color.surface.card2}", $type: "color" },
        },
        border: {
          default: { $value: "{color.surface.border}", $type: "color" },
        },
      },
    },
    status: {
      color: {
        status: {
          success: { $value: "{color.semantic.success}", $type: "color" },
          warning: { $value: "{color.semantic.warning}", $type: "color" },
          danger: { $value: "{color.semantic.danger}", $type: "color" },
          info: { $value: "{color.semantic.info}", $type: "color" },
        },
      },
    },
  };
}

const htmlPath = resolve(
  process.cwd(),
  "../../docs/design/trendlink-design-system.html",
);
const html = readFileSync(htmlPath, "utf8");
const cssVars = extractCssVariables(html);
const raw = buildRawTokens(cssVars);
const semantic = buildSemanticTokens();

writeDtcgJson(resolve(process.cwd(), "src/raw/color.json"), raw.color);
writeDtcgJson(resolve(process.cwd(), "src/raw/text.json"), raw.text);
writeDtcgJson(resolve(process.cwd(), "src/raw/dimension.json"), raw.dimension);
writeDtcgJson(
  resolve(process.cwd(), "src/raw/typography.json"),
  raw.typography,
);
writeDtcgJson(resolve(process.cwd(), "src/raw/gradient.json"), raw.gradient);
writeDtcgJson(resolve(process.cwd(), "src/raw/shadow.json"), raw.shadow);
writeDtcgJson(resolve(process.cwd(), "src/raw/motion.json"), raw.motion);
writeDtcgJson(
  resolve(process.cwd(), "src/semantic/color.json"),
  semantic.color,
);
writeDtcgJson(
  resolve(process.cwd(), "src/semantic/status.json"),
  semantic.status,
);

console.log(`Extracted ${cssVars.size} CSS variables into DTCG token files.`);
