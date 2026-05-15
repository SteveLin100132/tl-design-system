# Phase 1 — Design Token System: Interface Contracts

> Defines the public API surface of `@tl/tokens`.
> All consuming packages must conform to these contracts.

---

## 1. Package Entry Points Contract

Package name: `@tl/tokens`

### 1.1 Main Entry (JS)

```typescript
// import '@tl/tokens' → ./dist/tokens.js
// Export: resolved token objects (ESM)
import tokens from '@tl/tokens';

// Shape:
{
  color: {
    orange: { o50: '#fff7ed', o500: '#f97316', ... },
    blue: { b50: '#eff6ff', b500: '#3b82f6', ... },
    neutral: { n50: '#f8fafc', n900: '#0f172a', ... },
    text: { t1: '#0f172a', t2: '#475569', t3: '#94a3b8', tw: '#ffffff' },
    surface: { background: '#f8fafc', card: '#ffffff', card2: '#f1f5f9', border: '#e2e8f0' },
    semantic: { success: '#22c55e', warning: '#f59e0b', danger: '#ef4444', info: '#3b82f6', ... },
    brand: { primary: '#f97316', secondary: '#3b82f6', ... },
    // ...
  },
  typography: { fontFamily: { ... }, fontSize: { ... }, fontWeight: { ... } },
  spacing: { 4: '4px', 8: '8px', ... },
  dimension: { radius: { xs: '4px', sm: '6px', md: '8px', full: '9999px' } },
  gradient: { brand: 'linear-gradient(...)', ... },
  shadow: { sh1: '0 1px 3px ...', ... },
  motion: { duration: { fast: '180ms' }, easing: { default: 'ease' } }
}
```

**Contract guarantees**:

- All referenced tokens are resolved (no `{ref}` strings)
- Semantic tokens reflect their resolved raw token values
- Object shape is stable across patch releases

---

### 1.2 CSS Variables Entry

```typescript
// import '@tl/tokens/variables.css'
// → injects all CSS custom properties into :root
```

**Contract guarantees**:

- CSS variable naming: token key path converted to `--kebab-case` (e.g., `color.orange.o500` → `--color-orange-o500`)
- All raw and semantic tokens are exported as CSS variables
- Output is idempotent (byte-identical across identical source)
- No timestamps or build metadata in file content (`showFileHeader: false`)

**Example CSS output**:

```css
:root {
  --color-orange-o50: #fff7ed;
  --color-orange-o500: #f97316;
  --color-brand-primary: #f97316;
  --color-text-default: #0f172a;
  --dimension-radius-xs: 4px;
  --spacing-4: 4px;
  --motion-duration-fast: 180ms;
}
```

---

### 1.3 Tailwind Preset Entry

```typescript
// import '@tl/tokens/tailwind' → ./dist/tailwind/preset.js
// Usage in tailwind.config.js:
const tokenPreset = require("@tl/tokens/tailwind");
module.exports = {
  presets: [tokenPreset],
  // ...
};
```

**Contract guarantees**:

- Preset shape: `{ theme: { extend: { colors, borderRadius, spacing, fontFamily, fontSize, fontWeight, boxShadow } } }`
- All color values reference CSS variables (`var(--color-...)`) for Tailwind opacity modifier compatibility
- Preset is self-contained; no side effects on import

**Tailwind color extension shape**:

```javascript
{
  theme: {
    extend: {
      colors: {
        orange: { '50': 'var(--color-orange-o50)', '500': 'var(--color-orange-o500)', ... },
        brand: { primary: 'var(--color-brand-primary)', secondary: 'var(--color-brand-secondary)' },
        text: { default: 'var(--color-text-default)', muted: 'var(--color-text-muted)', ... },
        surface: { page: 'var(--color-surface-page)', ... },
        status: { success: 'var(--color-status-success)', ... }
      },
      borderRadius: {
        xs: 'var(--dimension-radius-xs)',
        sm: 'var(--dimension-radius-sm)',
        md: 'var(--dimension-radius-md)',
        full: 'var(--dimension-radius-full)'
      },
      spacing: {
        '4': 'var(--spacing-4)',
        '8': 'var(--spacing-8)',
        // ...
      }
    }
  }
}
```

---

### 1.4 Token JSON Entry

```typescript
// import '@tl/tokens/tokens.json'
// → raw DTCG-format JSON (nested, with $value/$type fields preserved)
```

**Contract guarantees**:

- Contains full raw + semantic token definitions in DTCG JSON format
- Includes `$version` semver field at root level
- Suitable for consumption by Figma Tokens / Token Studio plugins
- Output is idempotent

---

## 2. Token Schema Contract

### 2.1 DTCG JSON Structure

```typescript
interface TokenSchema {
  $version: string; // semver, e.g. "1.0.0"
  [category: string]: TokenGroup | string;
}

interface TokenGroup {
  $type?: DTCGTokenType; // inherited by children if present
  [key: string]: Token | TokenGroup | DTCGTokenType;
}

interface Token {
  $value: string; // raw value or {category.key} reference
  $type?: DTCGTokenType; // overrides parent $type if present
  $description?: string;
}

type DTCGTokenType =
  | "color"
  | "dimension"
  | "fontFamily"
  | "fontWeight"
  | "duration"
  | "cubicBezier"
  | "number"
  | "string"
  | "shadow"
  | "gradient";
```

### 2.2 Reference Syntax

Semantic tokens reference raw tokens using curly brace syntax:

```json
{ "$value": "{color.orange.o500}", "$type": "color" }
```

**Rules**:

- Reference path must resolve to an existing token in the merged token tree
- Circular references are prohibited
- Cross-file references are supported (all files are merged before resolution)

---

## 3. CSS Variable Naming Contract

| Token key path               | CSS variable name               |
| ---------------------------- | ------------------------------- |
| `color.orange.o500`          | `--color-orange-o500`           |
| `color.brand.primary`        | `--color-brand-primary`         |
| `dimension.radius.md`        | `--dimension-radius-md`         |
| `spacing.4`                  | `--spacing-4`                   |
| `typography.fontFamily.sans` | `--typography-font-family-sans` |
| `motion.duration.fast`       | `--motion-duration-fast`        |
| `gradient.brand`             | `--gradient-brand`              |
| `shadow.sh1`                 | `--shadow-sh1`                  |

**Transform rules**:

- `.` (dot) → `-` (hyphen)
- camelCase keys → kept as-is (no additional transform by css transformGroup)
- Numeric-only keys are kept numeric (e.g., `spacing.4` → `--spacing-4`)

---

## 4. Extraction Pipeline Contract

### 4.1 Input Contract

```
Input: docs/design/trendlink-design-system.html
Expected: Contains one or more <style> blocks with CSS custom properties declared in :root
```

### 4.2 Output Contract

The extraction script (`packages/tokens/scripts/extract.ts`) MUST produce:

- `packages/tokens/src/raw/*.json` — DTCG JSON files for each token category
- All CSS custom properties from the HTML source must appear in the output
- Values must be byte-identical to the source HTML
- Output is deterministic (same HTML input → same JSON output, same file order)

### 4.3 Idempotency Contract

**CI verification command**:

```bash
pnpm --filter @tl/tokens run extract
pnpm --filter @tl/tokens run build
git diff --exit-code packages/tokens/dist/
```

**Failure condition**: If `git diff` exits with non-zero code, the committed dist/ files are stale — CI MUST fail.

---

## 5. Version Metadata Contract

| Field      | Location                       | Format                       | Management          |
| ---------- | ------------------------------ | ---------------------------- | ------------------- |
| `$version` | Root of main token JSON schema | semver (`MAJOR.MINOR.PATCH`) | Manual by developer |

**Rules**:

- PATCH bump: no token key/structure changes, only value edits
- MINOR bump: new tokens added, no breaking changes
- MAJOR bump: token keys renamed, removed, or type changed

---

## 6. Consuming Package Contract

Packages that depend on `@tl/tokens` MUST:

1. Declare `@tl/tokens: "workspace:*"` in `package.json` dependencies
2. Ensure `@tl/tokens` is built before consuming it (handled by Turborepo `dependsOn: ["^build"]`)
3. Import CSS variables entry in root CSS/layout for CSS custom properties to be available
4. Use Tailwind preset entry rather than manually copying token values

**Prohibited patterns**:

- Hardcoding token hex values directly in component code
- Importing from `packages/tokens/src/` directly (internal files, not a stable API)
- Modifying `dist/` files manually

---

## Change Policy

| Contract section     | Breaking change if...                 |
| -------------------- | ------------------------------------- |
| Package entry points | Entry path changes or is removed      |
| CSS variable names   | Variable name renamed or removed      |
| Token key paths      | Key renamed, moved, or removed        |
| Token $type          | Type changed for existing token       |
| DTCG JSON structure  | Top-level category renamed or removed |

All breaking changes require a MAJOR version bump in `$version`.
