# Phase 1 — Design Token System: Quickstart Guide

> 面向開發者的 Design Token 工作流說明。
> 包含：提取 token、建構輸出、在消費方套件使用、CI 驗證。

---

## 前置需求

- Node.js ≥ 18
- pnpm ≥ 8
- Turborepo（workspace root 已設定）

---

## 1. 首次設定

```bash
# 安裝所有工作區相依
pnpm install

# 建構 tokens package（包含提取 + style-dictionary build）
pnpm --filter @tl/tokens build
```

建構完成後，`packages/tokens/dist/` 會包含：

- `variables.css` — CSS 自定義屬性
- `tokens.js` — ESM JS resolved token objects
- `tokens.json` — DTCG format JSON
- `tailwind/preset.js` — Tailwind v3 preset

---

## 2. 從設計稿提取 Token

```bash
# 重新從 docs/design/trendlink-design-system.html 提取
pnpm --filter @tl/tokens run extract

# 提取腳本輸出位置：packages/tokens/src/raw/*.json
```

> 提取後請執行 `git diff packages/tokens/src/` 確認差異是否符合預期。

---

## 3. 建構 Token 輸出

```bash
# 執行 Style Dictionary 建構
pnpm --filter @tl/tokens run build

# 或透過 Turborepo 建構整個 monorepo（tokens 會先建構）
pnpm turbo build
```

---

## 4. 在消費方套件使用 Token

### 4.1 CSS 自定義屬性（推薦給 CSS/HTML 使用）

```css
/* apps/portal/src/styles/global.css */
@import "@tl/tokens/variables.css";

/* 使用 */
.my-button {
  background-color: var(--color-brand-primary);
  border-radius: var(--dimension-radius-md);
}
```

### 4.2 Tailwind v3 Preset（推薦給 Tailwind 使用）

```javascript
// apps/portal/tailwind.config.js
const tokenPreset = require("@tl/tokens/tailwind");

module.exports = {
  presets: [tokenPreset],
  content: ["./src/**/*.{html,js,ts,jsx,tsx,vue}"],
  // ...
};
```

在 class 中使用：

```html
<button class="bg-brand-primary text-text-inverted rounded-md">Click me</button>
```

### 4.3 JS Token Objects（程式邏輯使用）

```javascript
// packages/ui/src/utils/tokens.ts
import tokens from "@tl/tokens";

const primaryColor = tokens.color.brand.primary; // '#f97316'
const fastDuration = tokens.motion.duration.fast; // '180ms'
```

### 4.4 Token JSON（Figma / Token Studio）

```
dist/tokens.json 可直接匯入 Figma Tokens 或 Token Studio 外掛。
```

---

## 5. 在 package.json 宣告相依

```json
// apps/portal/package.json 或 packages/ui/package.json
{
  "dependencies": {
    "@tl/tokens": "workspace:*"
  }
}
```

---

## 6. CI Idempotency 驗證

CI pipeline 執行以下命令以確保提交的 `dist/` 檔案是最新的：

```bash
# 1. 重新提取 token（不應有差異，設計稿未變更的情況下）
pnpm --filter @tl/tokens run extract

# 2. 重新建構
pnpm --filter @tl/tokens run build

# 3. 驗證 diff（有差異則 CI 失敗）
git diff --exit-code packages/tokens/dist/
```

**失敗原因排查**:

- 提取腳本有 bug 導致輸出不穩定 → 修復提取腳本
- 有人手動編輯 `dist/` → 重新執行 `pnpm build` 並提交
- HTML 設計稿被更新但 token 未重新提取 → 執行 `pnpm extract && pnpm build` 並提交

---

## 7. 更新 Token 值

當設計師更新 `docs/design/trendlink-design-system.html` 時：

```bash
# 1. 重新提取
pnpm --filter @tl/tokens run extract

# 2. 審查差異
git diff packages/tokens/src/

# 3. 建構並驗證
pnpm --filter @tl/tokens run build
git diff packages/tokens/dist/

# 4. 如確認無誤，提交所有變更
git add packages/tokens/src/ packages/tokens/dist/
git commit -m "tokens: update design tokens from latest design system HTML"
```

---

## 8. 新增 Token

1. 編輯 `packages/tokens/src/raw/<category>.json` 或 `src/semantic/<category>.json`
2. 遵循 DTCG 格式（`$value`、`$type` 欄位）
3. 更新 `$version`（semver patch 或 minor）
4. 執行 `pnpm --filter @tl/tokens run build`
5. 確認 `dist/` 輸出符合預期
6. 提交所有 `src/` 與 `dist/` 變更

---

## 9. 常見問題

**Q: 為什麼 `dist/` 也要 commit？**
A: CI 的 idempotency 驗證需要比對 committed dist 與重新建構的結果，確保無人手動修改輸出。

**Q: 為什麼 Tailwind 顏色使用 `var(--...)` 而非直接色碼？**
A: Tailwind v3 的 opacity modifier（如 `bg-brand-primary/50`）需要顏色透過 CSS 變數提供，讓 Tailwind 可插入 RGB channel。

**Q: token key path 改名了，消費方需要做什麼？**
A: token key 改名是 breaking change（MAJOR bump），消費方需同步更新所有 CSS variable 引用和 Tailwind class 名稱。

**Q: 可以同時使用 CSS variables 和 Tailwind preset 嗎？**
A: 可以，且推薦如此。CSS variables entry 注入 `:root`，Tailwind preset 引用這些 CSS variables，兩者互補。
