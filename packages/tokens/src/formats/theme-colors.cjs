function flattenColors(colors, prefix = []) {
  const result = {};
  Object.entries(colors).forEach(([key, value]) => {
    const path = [...prefix, key];
    if (value && typeof value === "object" && "$value" in value) {
      result[path.join("-")] = `var(--${path.join("-")})`;
      return;
    }
    if (value && typeof value === "object") {
      Object.assign(result, flattenColors(value, path));
    }
  });
  return result;
}

module.exports = function formatThemeColors({ dictionary }) {
  const flat = flattenColors(dictionary.tokens.color ?? {}, ["color"]);
  return `export default ${JSON.stringify(flat, null, 2)};\n`;
};
