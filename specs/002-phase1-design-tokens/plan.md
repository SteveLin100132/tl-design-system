# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]

**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION]

**Primary Dependencies**: [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION]

**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]

**Testing**: [e.g., pytest, XCTest, cargo test or NEEDS CLARIFICATION]

**Target Platform**: [e.g., Linux server, iOS 15+, WASM or NEEDS CLARIFICATION]

**Project Type**: [e.g., library/cli/web-service/mobile-app/compiler/desktop-app or NEEDS CLARIFICATION]

**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]

**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]

**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

````text
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
# Implementation Plan: Phase 1 — Design Token System

**Branch**: `002-phase1-design-tokens` | **Spec**: [specs/002-phase1-design-tokens/spec.md](./spec.md)

**Input**: Feature specification from `specs/002-phase1-design-tokens/spec.md`

---

## Summary

建立 `@tl/tokens` monorepo package，以 HTML 設計稿為唯一事實來源，透過自動化提取腳本將 CSS custom properties 轉換為 W3C DTCG 格式 token schema（雙層：raw + semantic），再由 Style Dictionary v4 建構出四種消費介面：CSS 自定義屬性、ESM JS 物件、Tailwind v3 preset、DTCG JSON。整體流程須通過 CI idempotency gate（byte-identical diff check）。

---

## Technical Context

**Language/Version**: TypeScript / Node.js 18+ (ESM)

**Primary Dependencies**:
- `style-dictionary` v4（DTCG-first token pipeline）
- `postcss`（CSS AST 解析）
- `cheerio`（HTML `<style>` block 提取）
- `pnpm` workspace（monorepo 套件管理）
- `turbo`（建構任務圖，確保 tokens 先建構）

**Storage**: 檔案系統（`packages/tokens/src/`、`packages/tokens/dist/`）

**Testing**: Vitest（單元測試）

**Target Platform**: Node.js build-time pipeline，輸出供瀏覽器消費

**Project Type**: Library（`packages/tokens` 為 monorepo 內部 package）

**Performance Goals**: 建構時間 < 30 秒；提取腳本 < 5 秒

**Constraints**: `dist/` 輸出必須 byte-identical（CI idempotency 要求）；無 dark mode（Phase 1 範圍）

**Scale/Scope**: ~100 raw tokens，~30 semantic tokens，4 輸出平台，3 消費方 package

---

## Constitution Check

*以下依據 `.specify/memory/constitution.md` 15 項原則進行 gate 評估。*

| Gate | 原則 | 狀態 | 說明 |
|------|------|------|------|
| G1 | 單一職責 | ✅ PASS | `@tl/tokens` 只負責 token 定義與輸出，不包含 UI 邏輯 |
| G2 | 最小依賴 | ✅ PASS | 僅引入必要工具（PostCSS、Cheerio、Style Dictionary） |
| G3 | 事實來源唯一 | ✅ PASS | 唯一來源為 `docs/design/trendlink-design-system.html` |
| G4 | 可測試性 | ✅ PASS | 提取腳本有 fixture HTML 單元測試；建構輸出有 idempotency 驗證 |
| G5 | 版本可追溯 | ✅ PASS | `$version` 在 schema root，語義版本管理 |
| G6 | 無循環相依 | ✅ PASS | Token package 不依賴任何消費方 package |
| G7 | CI 可驗證 | ✅ PASS | `git diff --exit-code dist/` 作為 CI gate |
| G8 | 文件同步 | ✅ PASS | `dist/` 與 `src/` 同時提交，quickstart.md 同步更新 |

**Post-design Re-check**: ✅ 所有 gate 仍然通過（Phase 1 設計未引入違例）

---

## Project Structure

### Documentation (this feature)

```text
specs/002-phase1-design-tokens/
├── plan.md              # 本文件（/speckit.plan 輸出）
├── research.md          # Phase 0 研究決策記錄
├── data-model.md        # Token 完整庫存與實體定義
├── quickstart.md        # 開發者工作流說明
├── contracts/
│   └── phase1-design-tokens-contracts.md  # @tl/tokens 公開 API 合約
└── tasks.md             # Phase 2 輸出（/speckit.tasks 生成）
````

### Source Code (repository root)

```text
packages/
└── tokens/
    ├── package.json          # name: @tl/tokens, exports map
    ├── style-dictionary.config.js  # SD v4 多平台設定
    ├── scripts/
    │   └── extract.ts        # HTML → DTCG JSON 提取腳本
    ├── src/
    │   ├── raw/
    │   │   ├── color.json
    │   │   ├── text.json
    │   │   ├── semantic.json
    │   │   ├── dimension.json
    │   │   ├── typography.json
    │   │   ├── gradient.json
    │   │   ├── shadow.json
    │   │   └── motion.json
    │   └── semantic/
    │       ├── color.json
    │       └── status.json
    └── dist/
        ├── variables.css
        ├── tokens.js
        ├── tokens.json
        └── tailwind/
            ├── themeColors.js
            ├── cssVarPlugin.js
            └── preset.js

docs/
└── design/
    └── trendlink-design-system.html  # 唯一設計事實來源（只讀）

.github/
└── workflows/
    └── tokens-ci.yml         # CI idempotency gate
```

**Structure Decision**: 採用 monorepo library package 模式。`packages/tokens` 作為獨立 package，透過 pnpm workspace exports 供消費方使用。

---

## Implementation Phases

> 7 個子 Phase（1A–1G），依賴順序排列。可並行的 task 標示 `[PARALLEL]`。

---

### Phase 1A: Source Analysis Layer（HTML 解析基礎設施）

**目標**: 建立從 HTML 提取 CSS custom properties 的可靠基礎設施。

| ID   | Task                                                                       | 類型  | 相依       | 輸出                           |
| ---- | -------------------------------------------------------------------------- | ----- | ---------- | ------------------------------ |
| 1A-1 | 建立 `packages/tokens/` 目錄結構（package.json skeleton）                  | Setup | —          | `packages/tokens/package.json` |
| 1A-2 | 安裝 postcss、cheerio devDependencies                                      | Setup | 1A-1       | `pnpm-lock.yaml`               |
| 1A-3 | 實作 `scripts/extract.ts`：Cheerio 載入 HTML，PostCSS 解析 `<style>` block | Code  | 1A-2       | `scripts/extract.ts`           |
| 1A-4 | 實作 CSS var name → token key path 對應 mapper                             | Code  | 1A-3       | mapper 函式                    |
| 1A-5 | 實作 $type 自動推斷（hex→color, Npx→dimension, Nms→duration 等）           | Code  | 1A-3       | inferType 函式                 |
| 1A-6 | 單元測試：fixture HTML → 期望 token JSON（覆蓋所有 token 類別）            | Test  | 1A-4, 1A-5 | `tests/extract.test.ts`        |

**驗證**: `pnpm test` → 所有 unit tests pass；`scripts/extract.ts` 可獨立執行

---

### Phase 1B: Token Schema Architecture（DTCG JSON 結構）

**目標**: 定義 DTCG JSON 檔案結構，包含 raw 與 semantic 兩層。

| ID                | Task                                                             | 類型 | 相依       | 輸出                          |
| ----------------- | ---------------------------------------------------------------- | ---- | ---------- | ----------------------------- |
| 1B-1 `[PARALLEL]` | 建立 `src/raw/*.json` DTCG skeleton                              | Code | —          | 8 個 raw token JSON 檔        |
| 1B-2 `[PARALLEL]` | 建立 `src/semantic/color.json`、`status.json`（含 `{ref}` 語法） | Code | —          | 2 個 semantic token JSON 檔   |
| 1B-3              | 在 schema root 加入 `"$version": "1.0.0"`                        | Code | 1B-1       | schema root                   |
| 1B-4              | 驗證腳本：掃描所有 semantic `{ref}` 確保無懸空引用               | Code | 1B-1, 1B-2 | `scripts/validate-refs.ts`    |
| 1B-5              | 單元測試：ref 驗證腳本                                           | Test | 1B-4       | `tests/validate-refs.test.ts` |

**驗證**: `node scripts/validate-refs.ts` → 0 errors；`pnpm test` → validate-refs tests pass

---

### Phase 1C: Token Extraction Pipeline（自動化提取）

**目標**: 執行提取腳本，從 HTML 生成完整 raw token JSON。

| ID   | Task                                                  | 類型   | 相依       | 輸出                           |
| ---- | ----------------------------------------------------- | ------ | ---------- | ------------------------------ |
| 1C-1 | 執行 `pnpm run extract` 產出 `src/raw/*.json`         | Run    | 1A-6, 1B-1 | `src/raw/*.json`（完整值）     |
| 1C-2 | 人工審查提取結果（對照 data-model.md 庫存 100% 核對） | Review | 1C-1       | 審查通過                       |
| 1C-3 | 修復提取腳本中發現的邊緣情況（如 gradient 多行值）    | Code   | 1C-2       | `scripts/extract.ts`（修正版） |
| 1C-4 | 重新執行並提交 `src/raw/*.json` 最終版                | Run    | 1C-3       | committed `src/raw/*.json`     |

**驗證**: `git diff src/raw/` 顯示完整 token 值（無 placeholder）；token 數量 ≥ 60

---

### Phase 1D: CSS Variable Generation（CSS 輸出）

**目標**: 設定 Style Dictionary v4，建構 `variables.css` 輸出。

| ID   | Task                                                                         | 類型  | 相依       | 輸出                         |
| ---- | ---------------------------------------------------------------------------- | ----- | ---------- | ---------------------------- |
| 1D-1 | 安裝 `style-dictionary` v4 devDependency                                     | Setup | 1A-1       | `package.json`               |
| 1D-2 | 建立 `style-dictionary.config.js`（`css` platform，`showFileHeader: false`） | Code  | 1D-1       | `style-dictionary.config.js` |
| 1D-3 | 設定 `source: ['src/raw/**/*.json', 'src/semantic/**/*.json']`               | Code  | 1D-2       | config 更新                  |
| 1D-4 | 執行 `pnpm run build:css`，驗證 `dist/variables.css` 輸出                    | Run   | 1D-3, 1C-4 | `dist/variables.css`         |
| 1D-5 | 驗證 idempotency：連續兩次 build，`git diff dist/variables.css` 應無差異     | Test  | 1D-4       | idempotency 確認             |

**驗證**: `dist/variables.css` 含所有 `:root` 變數；連續 build byte-identical

---

### Phase 1E: Tailwind Integration Layer（Tailwind 輸出）

**目標**: 建構 Tailwind v3 preset，確保 opacity modifier 相容。

| ID                | Task                                                           | 類型 | 相依       | 輸出                      |
| ----------------- | -------------------------------------------------------------- | ---- | ---------- | ------------------------- |
| 1E-1 `[PARALLEL]` | 在 SD config 加入 `tailwind` platform，設定 custom format hook | Code | 1D-2       | config 更新               |
| 1E-2 `[PARALLEL]` | 實作 `themeColors.js` format（扁平 key → CSS var 引用）        | Code | 1E-1       | format function           |
| 1E-3              | 實作 `preset.js` format（Tailwind theme.extend 物件）          | Code | 1E-2       | format function           |
| 1E-4              | 執行 build，驗證 `dist/tailwind/preset.js` 輸出                | Run  | 1E-3, 1C-4 | `dist/tailwind/preset.js` |
| 1E-5              | 整合驗證：在測試用 `tailwind.config.js` 載入 preset            | Test | 1E-4       | 測試通過                  |

**驗證**: `dist/tailwind/preset.js` 可 `require()` 載入；`bg-brand-primary` 生成正確 CSS

---

### Phase 1F: Validation & Compliance System（驗證系統）

**目標**: ESM JS 輸出 + 完整驗證腳本，確保符合 FR/SC 要求。

| ID                | Task                                                                     | 類型 | 相依             | 輸出                            |
| ----------------- | ------------------------------------------------------------------------ | ---- | ---------------- | ------------------------------- |
| 1F-1 `[PARALLEL]` | 在 SD config 加入 `esm` platform（`javascript/es6` format）              | Code | 1D-2             | config 更新                     |
| 1F-2 `[PARALLEL]` | 在 SD config 加入 `json` platform（`json/nested` format）                | Code | 1D-2             | config 更新                     |
| 1F-3              | 執行完整 build（所有 4 個 platform）                                     | Run  | 1F-1, 1F-2, 1E-4 | 完整 `dist/`                    |
| 1F-4              | 建立 `scripts/validate-schema.ts`：驗證 $version semver、無 hardcoded 值 | Code | 1B-4             | `scripts/validate-schema.ts`    |
| 1F-5              | 單元測試：schema 驗證腳本                                                | Test | 1F-4             | `tests/validate-schema.test.ts` |
| 1F-6              | 建立 `package.json` scripts：`extract`、`build`、`validate`、`test`      | Code | 1F-3             | `package.json` scripts          |

**驗證**: `pnpm run validate` → 0 errors；`pnpm test` → all pass（coverage ≥ 80%）

---

### Phase 1G: CI/CD Integration（CI 整合）

**目標**: 完成 monorepo 整合、package exports、CI idempotency workflow。

| ID   | Task                                                                      | 類型        | 相依       | 輸出                   |
| ---- | ------------------------------------------------------------------------- | ----------- | ---------- | ---------------------- |
| 1G-1 | 完善 `package.json` exports map（4 entry points）                         | Code        | 1F-6       | `package.json` exports |
| 1G-2 | 在 `turbo.json` 確認 `build` task 有 `"dependsOn": ["^build"]`            | Config      | 1G-1       | `turbo.json`           |
| 1G-3 | 建立 `.github/workflows/tokens-ci.yml`（extract + build + git diff gate） | Config      | 1G-2       | CI workflow            |
| 1G-4 | 提交 `dist/` 最終建構結果（作為 CI baseline）                             | Run         | 1F-3       | committed `dist/`      |
| 1G-5 | CI smoke test：觸發 workflow，確認 pass                                   | Test        | 1G-3, 1G-4 | CI green               |
| 1G-6 | 消費方整合驗證（`apps/portal` 或 `packages/ui` 試用 preset）              | Integration | 1G-1       | 消費方引入成功         |

**驗證**: `tokens-ci.yml` 在 PR 上通過；`pnpm turbo build` 全 monorepo 成功

---

## Dependency Graph

```
1A (HTML 解析) ─┬─► 1C (提取執行) ─┬─► 1D (CSS 輸出) ─┬─► 1F (驗證) ─► 1G (CI)
                │                   │                   │
1B (JSON 結構) ─┘                   └─► 1E (Tailwind) ──┘
```

**Critical path**: 1A → 1C → 1D → 1F → 1G

**Parallel opportunities**: 1A ‖ 1B；1D ‖ 1E（1C 完成後）；1F-1 ‖ 1F-2；1E-1 ‖ 1E-2

---

## Verification Strategy

| Phase | 本地驗證                                    | CI 驗證          | 失敗條件                    |
| ----- | ------------------------------------------- | ---------------- | --------------------------- |
| 1A    | `pnpm test` unit tests                      | PR check         | 有 CSS var 未被提取         |
| 1B    | `node scripts/validate-refs.ts`             | PR check         | 懸空引用                    |
| 1C    | 人工對照 data-model.md                      | —                | token 數量 < 庫存           |
| 1D    | `git diff dist/variables.css`（兩次 build） | idempotency gate | byte 不一致                 |
| 1E    | Tailwind class 生成確認                     | —                | preset 載入失敗             |
| 1F    | `pnpm run validate` + `pnpm test`           | PR check         | 任何 violation 或 test fail |
| 1G    | `pnpm turbo build` 全 monorepo              | `tokens-ci.yml`  | CI diff 非零                |

---

## Complexity Tracking

> 無 constitution 違例，此區塊不需填寫。
