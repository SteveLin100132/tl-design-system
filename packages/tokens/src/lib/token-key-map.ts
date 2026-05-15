const directMap: Record<string, string> = {
  "--bg": "color.surface.background",
  "--card": "color.surface.card",
  "--card2": "color.surface.card2",
  "--border": "color.surface.border",
  "--success": "color.semantic.success",
  "--success-bg": "color.semantic.successBg",
  "--success-border": "color.semantic.successBorder",
  "--warning": "color.semantic.warning",
  "--warning-bg": "color.semantic.warningBg",
  "--warning-border": "color.semantic.warningBorder",
  "--danger": "color.semantic.danger",
  "--danger-bg": "color.semantic.dangerBg",
  "--danger-border": "color.semantic.dangerBorder",
  "--info": "color.semantic.info",
  "--info-bg": "color.semantic.infoBg",
  "--info-border": "color.semantic.infoBorder",
  "--r-xs": "dimension.radius.xs",
  "--r-sm": "dimension.radius.sm",
  "--r-md": "dimension.radius.md",
  "--r-full": "dimension.radius.full",
  "--grad-brand": "gradient.brand",
  "--grad-orange": "gradient.orange",
  "--grad-blue": "gradient.blue",
  "--grad-sidebar": "gradient.sidebar",
  "--sh1": "shadow.sh1",
  "--sh2": "shadow.sh2",
  "--sh3": "shadow.sh3",
  "--sh4": "shadow.sh4",
};

export function mapCssVarToRawPath(cssVarName: string): string | undefined {
  const normalized = cssVarName.trim();
  if (directMap[normalized]) {
    return directMap[normalized];
  }

  const short = normalized.replace(/^--/, "");

  if (/^o\d+$/.test(short)) {
    return `color.orange.${short}`;
  }
  if (/^b\d+$/.test(short)) {
    return `color.blue.${short}`;
  }
  if (/^n\d+$/.test(short)) {
    return `color.neutral.${short}`;
  }
  if (/^t[123w]$/.test(short)) {
    return `color.text.${short}`;
  }

  return undefined;
}
