module.exports = function formatPreset({ dictionary }) {
  const colors = {};
  const colorGroup = dictionary.tokens.color ?? {};

  function flatten(obj, prefix = []) {
    Object.entries(obj).forEach(([key, value]) => {
      const path = [...prefix, key];
      if (value && typeof value === "object" && "$value" in value) {
        const cssVar = `var(--${path.join("-")})`;
        const leaf = path[path.length - 1];
        colors[leaf] = cssVar;
        return;
      }
      if (value && typeof value === "object") {
        flatten(value, path);
      }
    });
  }

  flatten(colorGroup, ["color"]);

  const preset = {
    theme: {
      extend: {
        colors,
      },
    },
  };

  return `const preset = ${JSON.stringify(preset, null, 2)};\nexport default preset;\n`;
};
