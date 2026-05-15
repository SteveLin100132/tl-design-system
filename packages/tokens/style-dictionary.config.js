import StyleDictionary from "style-dictionary";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const themeColorsFormat = require("./src/formats/theme-colors.cjs");
const presetFormat = require("./src/formats/preset.cjs");

StyleDictionary.registerFormat({
  name: "tailwind/theme-colors",
  format: themeColorsFormat,
});

StyleDictionary.registerFormat({
  name: "tailwind/preset",
  format: presetFormat,
});

export default {
  source: ["src/tokens.json"],
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "dist/",
      options: { showFileHeader: false },
      files: [{ destination: "variables.css", format: "css/variables" }],
    },
    esm: {
      transformGroup: "js",
      buildPath: "dist/",
      options: { showFileHeader: false },
      files: [{ destination: "tokens.js", format: "javascript/es6" }],
    },
    json: {
      transformGroup: "js",
      buildPath: "dist/",
      options: { showFileHeader: false },
      files: [{ destination: "tokens.json", format: "json/nested" }],
    },
    tailwind: {
      transformGroup: "js",
      buildPath: "dist/tailwind/",
      options: { showFileHeader: false },
      files: [
        { destination: "themeColors.js", format: "tailwind/theme-colors" },
        { destination: "preset.js", format: "tailwind/preset" },
      ],
    },
  },
};
