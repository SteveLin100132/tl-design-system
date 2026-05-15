export function inferTokenType(value: string): string {
  const normalized = value.trim().toLowerCase();

  if (
    /^#([0-9a-f]{3,8})$/.test(normalized) ||
    /^rgba?\(/.test(normalized) ||
    /^hsla?\(/.test(normalized)
  ) {
    return "color";
  }
  if (/gradient\(/.test(normalized)) {
    return "gradient";
  }
  if (/^-?\d+(\.\d+)?px$/.test(normalized)) {
    return "dimension";
  }
  if (/^-?\d+(\.\d+)?ms$/.test(normalized)) {
    return "duration";
  }
  if (/^cubic-bezier\(/.test(normalized) || normalized === "ease") {
    return "cubicBezier";
  }
  if (/^-?\d+(\.\d+)?$/.test(normalized)) {
    return "number";
  }

  return "string";
}
