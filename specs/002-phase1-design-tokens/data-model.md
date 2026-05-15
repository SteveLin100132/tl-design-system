# Phase 1 — Design Token System: Data Model

> Derived from `specs/002-phase1-design-tokens/spec.md` and `research.md`.
> Authoritative token inventory and entity definitions for implementation.

---

## 核心實體（Core Entities）

### Entity 1: Raw Token

**定義**: 直接對應 HTML 設計稿 CSS variable 的原子值。

| 欄位           | 類型    | 說明                                 |
| -------------- | ------- | ------------------------------------ |
| `$value`       | string  | 原始 CSS 值（如 `#f97316`、`8px`）   |
| `$type`        | string  | DTCG token type（見下表）            |
| `$description` | string? | 可選描述                             |
| key path       | string  | 點分隔路徑（如 `color.orange.o500`） |

**DTCG $type 對照**:
| 值格式 | $type |
|--------|-------|
| `#rrggbb`, `rgb()`, `hsl()` | `color` |
| `linear-gradient(...)` | `gradient` |
| `Npx` | `dimension` |
| `Nms` | `duration` |
| 字串（字型名稱等） | `fontFamily` / `string` |

---

### Entity 2: Semantic Token

**定義**: 語義命名的 token，透過引用指向 Raw Token。

| 欄位     | 類型   | 說明                                  |
| -------- | ------ | ------------------------------------- |
| `$value` | string | 引用語法 `{category.subcategory.key}` |
| `$type`  | string | 同被引用的 raw token type             |
| key path | string | 語義鍵名（如 `color.brand.primary`）  |

**引用格式**: `{color.orange.o500}` → Style Dictionary 在建構時自動解析。

---

### Entity 3: Token Schema File

**定義**: 存放於 `packages/tokens/src/` 下的 DTCG JSON 檔案。

| 欄位             | 類型   | 說明                             |
| ---------------- | ------ | -------------------------------- |
| `$version`       | string | semver，置於根層（如 `"1.0.0"`） |
| token categories | object | 巢狀 token 物件                  |
| file path        | string | `src/raw/` 或 `src/semantic/`    |

---

### Entity 4: CSS Variable Map

**定義**: Style Dictionary 建構輸出的 `variables.css`。

**格式**:

```css
:root {
  --color-orange-o500: #f97316;
  --color-brand-primary: #f97316;
}
```

**命名規則**: 點分隔路徑 → kebab-case（Style Dictionary `css` transformGroup 預設）。

---

### Entity 5: Tailwind Preset

**定義**: 供 Tailwind v3 消費的 preset 物件，包含 theme extension。

**結構**:

```javascript
// preset.js
export default {
  theme: {
    extend: {
      colors: {
        brand: { primary: "var(--color-brand-primary)" },
      },
    },
  },
};
```

---

## Raw Token 完整庫存

### 顏色 — 品牌橙色 (`color.orange.*`)

| Raw Token Key       | CSS var  | 值        | $type |
| ------------------- | -------- | --------- | ----- |
| `color.orange.o50`  | `--o50`  | `#fff7ed` | color |
| `color.orange.o100` | `--o100` | `#ffedd5` | color |
| `color.orange.o200` | `--o200` | `#fed7aa` | color |
| `color.orange.o300` | `--o300` | `#fdba74` | color |
| `color.orange.o400` | `--o400` | `#fb923c` | color |
| `color.orange.o500` | `--o500` | `#f97316` | color |
| `color.orange.o600` | `--o600` | `#ea580c` | color |
| `color.orange.o700` | `--o700` | `#c2410c` | color |
| `color.orange.o800` | `--o800` | `#9a3412` | color |
| `color.orange.o900` | `--o900` | `#7c2d12` | color |

### 顏色 — 品牌藍色 (`color.blue.*`)

| Raw Token Key     | CSS var  | 值        | $type |
| ----------------- | -------- | --------- | ----- |
| `color.blue.b50`  | `--b50`  | `#eff6ff` | color |
| `color.blue.b100` | `--b100` | `#dbeafe` | color |
| `color.blue.b200` | `--b200` | `#bfdbfe` | color |
| `color.blue.b300` | `--b300` | `#93c5fd` | color |
| `color.blue.b400` | `--b400` | `#60a5fa` | color |
| `color.blue.b500` | `--b500` | `#3b82f6` | color |
| `color.blue.b600` | `--b600` | `#2563eb` | color |
| `color.blue.b700` | `--b700` | `#1d4ed8` | color |
| `color.blue.b800` | `--b800` | `#1e40af` | color |
| `color.blue.b900` | `--b900` | `#1e3a8a` | color |

### 顏色 — 中性色 (`color.neutral.*`)

| Raw Token Key        | CSS var  | 值        | $type |
| -------------------- | -------- | --------- | ----- |
| `color.neutral.n50`  | `--n50`  | `#f8fafc` | color |
| `color.neutral.n100` | `--n100` | `#f1f5f9` | color |
| `color.neutral.n200` | `--n200` | `#e2e8f0` | color |
| `color.neutral.n300` | `--n300` | `#cbd5e1` | color |
| `color.neutral.n400` | `--n400` | `#94a3b8` | color |
| `color.neutral.n500` | `--n500` | `#64748b` | color |
| `color.neutral.n600` | `--n600` | `#475569` | color |
| `color.neutral.n700` | `--n700` | `#334155` | color |
| `color.neutral.n800` | `--n800` | `#1e293b` | color |
| `color.neutral.n900` | `--n900` | `#0f172a` | color |

### 顏色 — 文字 (`color.text.*`)

| Raw Token Key   | CSS var | 值        | $type |
| --------------- | ------- | --------- | ----- |
| `color.text.t1` | `--t1`  | `#0f172a` | color |
| `color.text.t2` | `--t2`  | `#475569` | color |
| `color.text.t3` | `--t3`  | `#94a3b8` | color |
| `color.text.tw` | `--tw`  | `#ffffff` | color |

### 顏色 — 表面 (`color.surface.*`)

| Raw Token Key              | CSS var    | 值        | $type |
| -------------------------- | ---------- | --------- | ----- |
| `color.surface.background` | `--bg`     | `#f8fafc` | color |
| `color.surface.card`       | `--card`   | `#ffffff` | color |
| `color.surface.card2`      | `--card2`  | `#f1f5f9` | color |
| `color.surface.border`     | `--border` | `#e2e8f0` | color |

### 顏色 — 語義狀態 (`color.semantic.*`)

| Raw Token Key                  | CSS var            | 值        | $type |
| ------------------------------ | ------------------ | --------- | ----- |
| `color.semantic.success`       | `--success`        | `#22c55e` | color |
| `color.semantic.successBg`     | `--success-bg`     | `#f0fdf4` | color |
| `color.semantic.successBorder` | `--success-border` | `#bbf7d0` | color |
| `color.semantic.warning`       | `--warning`        | `#f59e0b` | color |
| `color.semantic.warningBg`     | `--warning-bg`     | `#fffbeb` | color |
| `color.semantic.warningBorder` | `--warning-border` | `#fde68a` | color |
| `color.semantic.danger`        | `--danger`         | `#ef4444` | color |
| `color.semantic.dangerBg`      | `--danger-bg`      | `#fef2f2` | color |
| `color.semantic.dangerBorder`  | `--danger-border`  | `#fecaca` | color |
| `color.semantic.info`          | `--info`           | `#3b82f6` | color |
| `color.semantic.infoBg`        | `--info-bg`        | `#eff6ff` | color |
| `color.semantic.infoBorder`    | `--info-border`    | `#bfdbfe` | color |

### 尺寸 — 圓角 (`dimension.radius.*`)

| Raw Token Key           | CSS var    | 值       | $type     |
| ----------------------- | ---------- | -------- | --------- |
| `dimension.radius.xs`   | `--r-xs`   | `4px`    | dimension |
| `dimension.radius.sm`   | `--r-sm`   | `6px`    | dimension |
| `dimension.radius.md`   | `--r-md`   | `8px`    | dimension |
| `dimension.radius.full` | `--r-full` | `9999px` | dimension |

### 漸層 (`gradient.*`)

| Raw Token Key      | CSS var          | 值                                                  | $type    |
| ------------------ | ---------------- | --------------------------------------------------- | -------- |
| `gradient.brand`   | `--grad-brand`   | `linear-gradient(135deg, #f97316 0%, #3b82f6 100%)` | gradient |
| `gradient.orange`  | `--grad-orange`  | `linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)` | gradient |
| `gradient.blue`    | `--grad-blue`    | `linear-gradient(135deg, #eff6ff 0%, #bfdbfe 100%)` | gradient |
| `gradient.sidebar` | `--grad-sidebar` | `linear-gradient(180deg, #1e293b 0%, #0f172a 100%)` | gradient |

### 陰影 (`shadow.*`)

| Raw Token Key | CSS var | 值                                                            | $type  |
| ------------- | ------- | ------------------------------------------------------------- | ------ |
| `shadow.sh1`  | `--sh1` | `0 1px 3px rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.06)`         | shadow |
| `shadow.sh2`  | `--sh2` | `0 4px 6px -1px rgba(0,0,0,.1),0 2px 4px -2px rgba(0,0,0,.1)` | shadow |
| `shadow.sh3`  | `--sh3` | `0 0 0 3px rgba(249,115,22,.25)`                              | shadow |
| `shadow.sh4`  | `--sh4` | `0 0 0 3px rgba(59,130,246,.25)`                              | shadow |

### 間距 (`spacing.*`)

> 注意：HTML 中無對應 CSS custom property，來源為設計稿文件記載的尺度。

| Raw Token Key | 值     | $type     |
| ------------- | ------ | --------- |
| `spacing.4`   | `4px`  | dimension |
| `spacing.8`   | `8px`  | dimension |
| `spacing.12`  | `12px` | dimension |
| `spacing.16`  | `16px` | dimension |
| `spacing.24`  | `24px` | dimension |
| `spacing.32`  | `32px` | dimension |
| `spacing.48`  | `48px` | dimension |
| `spacing.64`  | `64px` | dimension |

### 字型 (`typography.*`)

> 注意：HTML 中字型值宣告於 `:root` 或 `body`，非獨立 CSS var。

| Raw Token Key                     | 值                           | $type      |
| --------------------------------- | ---------------------------- | ---------- |
| `typography.fontFamily.sans`      | `"Inter", sans-serif`        | fontFamily |
| `typography.fontFamily.sansTC`    | `"Noto Sans TC", sans-serif` | fontFamily |
| `typography.fontSize.xs`          | `12px`                       | dimension  |
| `typography.fontSize.sm`          | `14px`                       | dimension  |
| `typography.fontSize.base`        | `18px`                       | dimension  |
| `typography.fontSize.lg`          | `22px`                       | dimension  |
| `typography.fontSize.xl`          | `28px`                       | dimension  |
| `typography.fontSize.2xl`         | `36px`                       | dimension  |
| `typography.fontSize.3xl`         | `42px`                       | dimension  |
| `typography.fontSize.4xl`         | `56px`                       | dimension  |
| `typography.fontWeight.light`     | `300`                        | number     |
| `typography.fontWeight.regular`   | `400`                        | number     |
| `typography.fontWeight.medium`    | `500`                        | number     |
| `typography.fontWeight.semibold`  | `600`                        | number     |
| `typography.fontWeight.bold`      | `700`                        | number     |
| `typography.fontWeight.extrabold` | `800`                        | number     |

### 動態 (`motion.*`)

> 注意：來源為 HTML 中 component 的 `transition: all 180ms` 使用模式。

| Raw Token Key           | 值      | $type       |
| ----------------------- | ------- | ----------- |
| `motion.duration.fast`  | `180ms` | duration    |
| `motion.easing.default` | `ease`  | cubicBezier |

---

## Semantic Token 完整庫存

| Semantic Token Key           | 引用 Raw Token               | 用途       |
| ---------------------------- | ---------------------------- | ---------- |
| `color.brand.primary`        | `{color.orange.o500}`        | 主品牌色   |
| `color.brand.primaryLight`   | `{color.orange.o400}`        | 主品牌淺色 |
| `color.brand.primaryDark`    | `{color.orange.o600}`        | 主品牌深色 |
| `color.brand.secondary`      | `{color.blue.b500}`          | 副品牌色   |
| `color.brand.secondaryLight` | `{color.blue.b400}`          | 副品牌淺色 |
| `color.brand.secondaryDark`  | `{color.blue.b600}`          | 副品牌深色 |
| `color.text.default`         | `{color.text.t1}`            | 主要文字   |
| `color.text.muted`           | `{color.text.t2}`            | 次要文字   |
| `color.text.subtle`          | `{color.text.t3}`            | 輔助文字   |
| `color.text.inverted`        | `{color.text.tw}`            | 反白文字   |
| `color.surface.page`         | `{color.surface.background}` | 頁面背景   |
| `color.surface.elevated`     | `{color.surface.card}`       | 卡片/浮層  |
| `color.surface.sunken`       | `{color.surface.card2}`      | 內嵌區域   |
| `color.border.default`       | `{color.surface.border}`     | 預設邊框   |
| `color.status.success`       | `{color.semantic.success}`   | 成功狀態   |
| `color.status.warning`       | `{color.semantic.warning}`   | 警告狀態   |
| `color.status.danger`        | `{color.semantic.danger}`    | 危險狀態   |
| `color.status.info`          | `{color.semantic.info}`      | 資訊狀態   |

---

## 驗證規則

| 規則                   | 說明                                                         |
| ---------------------- | ------------------------------------------------------------ |
| 無懸空引用             | 語義 token 的 `{ref}` 必須指向已存在的 raw token             |
| 無硬編碼值             | 語義 token 的 `$value` 必須使用 `{ref}` 語法，不得直接寫色碼 |
| semver 格式            | schema root 的 `$version` 必須符合 `^\d+\.\d+\.\d+$`         |
| 無缺失 $type           | 每個 leaf token 必須可解析 $type（直接宣告或從 parent 繼承） |
| Raw token 與 HTML 一致 | 提取腳本輸出須與 HTML CSS variables 值 byte-identical        |

---

## 檔案結構對應

```
packages/tokens/
├── src/
│   ├── raw/
│   │   ├── color.json          ← color.orange.*, color.blue.*, color.neutral.*
│   │   ├── text.json           ← color.text.*, color.surface.*
│   │   ├── semantic.json       ← color.semantic.*
│   │   ├── dimension.json      ← dimension.radius.*, spacing.*
│   │   ├── typography.json     ← typography.*
│   │   ├── gradient.json       ← gradient.*
│   │   ├── shadow.json         ← shadow.*
│   │   └── motion.json         ← motion.*
│   └── semantic/
│       ├── color.json          ← color.brand.*, color.text.*, color.surface.*, color.border.*
│       └── status.json         ← color.status.*
└── dist/
    ├── variables.css
    ├── tokens.js
    ├── tokens.json
    └── tailwind/
        ├── themeColors.js
        ├── cssVarPlugin.js
        └── preset.js
```
