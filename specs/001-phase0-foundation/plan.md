# Implementation Plan: Phase 0 Foundation 基礎建設

**Branch**: `[001-before-specify-hook]` | **Date**: 2026-05-15 | **Spec**: `/specs/001-phase0-foundation/spec.md`

**Input**: Feature specification from `/specs/001-phase0-foundation/spec.md`

## Summary

本計畫將 Phase 0 規格拆解為可依序執行且可在 CI 驗證的基礎建設任務，聚焦於 monorepo、空殼 apps、空殼 packages、共享配置、CI/CD 與 preview deployment 接線。

此計畫嚴格限制在基礎建設層：不實作 UI 元件、不定義 design tokens、不導入 docs 內容、不實作 registry 功能邏輯。

## Technical Context

**Language/Version**: TypeScript 5.x（strict mode）、Node.js（主版本鎖定）、pnpm（主版本鎖定）

**Primary Dependencies**: pnpm workspace、turborepo、Next.js（App Router skeleton）、Storybook（baseline）、ESLint、Prettier、Tailwind（base config only）、GitHub Actions、Netlify（preview）

**Storage**: N/A（本階段不含業務資料儲存）

**Testing**: lint、typecheck、workspace build、storybook build（皆可在空殼內容下執行）

**Target Platform**: Web monorepo（本地開發環境 + GitHub Actions CI + Netlify Preview）

**Project Type**: Monorepo frontend infrastructure platform

**Performance Goals**:

- 首次安裝成功率 >= 95%
- 全 workspace build 成功率 100%
- portal / storybook 5 分鐘內可啟動空殼

**Constraints**:

- 禁止 UI implementation
- 禁止 design token values
- 禁止 design system logic
- Phase 0 僅允許 preview deployment
- turborepo 僅使用本地與 CI 快取

**Scale/Scope**:

- Apps: 2（portal, storybook）
- Packages: 7（ui, tokens, utils, icons, tailwind, eslint-config, tsconfig）
- 支援後續 tokens / ui / docs / registry 擴展，但本階段不實作

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Design Gate 評估

- Gate 1 - 架構一致性（原則 II）: PASS
  - 計畫完全採用既定 monorepo 結構與指定工具鏈。
- Gate 2 - Phase 邊界治理（原則 I, III, IV, XII）: PASS
  - 明確禁止 UI、tokens、docs、registry 邏輯落地。
- Gate 3 - 品質門檻（原則 X）: PASS
  - strict TS、ESLint、Prettier、no unused dependencies 納入任務。
- Gate 4 - CI/CD 合規（原則 VII）: CONDITIONAL PASS
  - 本階段依 spec 明確排除 design validation / visual regression，屬於 phase-based deferred controls，將於後續 phase 啟用。
- Gate 5 - 文件語言（原則 XI）: PASS
  - 規劃產物以繁體中文輸出。

## Project Structure

### Documentation (this feature)

```text
specs/001-phase0-foundation/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── phase0-foundation-contracts.md
└── tasks.md
```

### Source Code (repository root)

```text
apps/
├── portal/
└── storybook/

packages/
├── ui/
├── tokens/
├── utils/
├── icons/
├── tailwind/
├── eslint-config/
└── tsconfig/

registry/
tooling/

.github/
└── workflows/
```

**Structure Decision**: 採用 monorepo 多工作區結構，以 apps 與 packages 分離，並預留 registry/tooling；任務圖與 Turborepo pipeline 對齊 build graph，滿足可平行與可驗證要求。

## Execution Phases

### Phase 0A：Repository Bootstrap

- 目標：建立可安裝、可解析 workspace、可執行 turbo 的 repo 基線。
- 交付：root package.json、pnpm-workspace.yaml、turbo.json、基礎目錄骨架。

### Phase 0B：Workspace & Package Initialization

- 目標：建立 apps/packages 的空殼與可匯入邊界。
- 交付：apps/portal、apps/storybook、packages/\* placeholder 結構。

### Phase 0C：Application Shell Setup

- 目標：完成 portal 與 storybook 的最小可啟動殼層。
- 交付：portal landing/docs placeholder、storybook empty index。

### Phase 0D：Build System & Tooling

- 目標：完成 strict TS、ESLint、Prettier、Tailwind base config 與 shared config linking。
- 交付：shared config packages、workspace scripts、一致化檢查命令。

### Phase 0E：CI/CD Setup

- 目標：建立可在空殼內容通過的 CI pipeline。
- 交付：lint/typecheck/build/storybook build jobs，並排除 phase 禁止檢查。

### Phase 0F：Deployment Wiring

- 目標：完成 portal/storybook 的 Netlify preview only 接線。
- 交付：deploy 設定占位、preview 驗證流程、production deploy 禁止規則。

## Task Graph

| Task ID | Description                                                                   | Type   | Dependencies              | Output Artifact                            | Verification Method                  |
| ------- | ----------------------------------------------------------------------------- | ------ | ------------------------- | ------------------------------------------ | ------------------------------------ |
| P0A-T01 | 建立根目錄腳手架（apps/packages/registry/tooling）                            | setup  | -                         | 目錄結構                                   | `pnpm -w list` 可解析 workspace      |
| P0A-T02 | 建立 pnpm workspace 設定與 root scripts                                       | config | P0A-T01                   | `pnpm-workspace.yaml`, root `package.json` | `pnpm install` 成功                  |
| P0A-T03 | 建立 turborepo pipeline 與 task 拓樸                                          | config | P0A-T02                   | `turbo.json`                               | `pnpm turbo run build --dry` 通過    |
| P0B-T01 | 初始化 packages 空殼（ui/tokens/utils/icons/tailwind/eslint-config/tsconfig） | setup  | P0A-T03                   | `packages/*`                               | 各 package 可被 `pnpm -r build` 探測 |
| P0B-T02 | 建立 package 邊界規則（ui export-only、tokens schema-only）                   | config | P0B-T01                   | placeholder exports/schemas                | 靜態檢查不含元件與 token values      |
| P0B-T03 | 初始化 apps 空殼（portal/storybook）                                          | setup  | P0A-T03                   | `apps/portal`, `apps/storybook`            | apps 工作區可被解析                  |
| P0C-T01 | 完成 portal App Router skeleton（landing + /docs + layout）                   | build  | P0B-T03                   | portal shell routes                        | `pnpm --filter portal dev` 可啟動    |
| P0C-T02 | 完成 storybook baseline 與 empty component index                              | build  | P0B-T03                   | storybook skeleton                         | `pnpm --filter storybook dev` 可啟動 |
| P0D-T01 | 建立 shared tsconfig strict 與引用鏈                                          | config | P0B-T01                   | `packages/tsconfig`                        | `pnpm -r typecheck` 通過             |
| P0D-T02 | 建立 shared eslint/prettier 設定與工作區套用                                  | config | P0B-T01                   | `packages/eslint-config`, prettier config  | `pnpm -r lint` 通過                  |
| P0D-T03 | 建立 tailwind base config（token-ready, no values）                           | config | P0B-T01                   | `packages/tailwind`                        | 配置存在且無 design tokens           |
| P0D-T04 | 完成 build/link scripts 與 no-unused-dependencies 基線                        | config | P0D-T01, P0D-T02, P0D-T03 | root/package scripts                       | 本地全量檢查一鍵執行成功             |
| P0E-T01 | 建立 GitHub Actions（lint/typecheck/build/storybook build）                   | verify | P0D-T04, P0C-T01, P0C-T02 | workflow yaml                              | CI 全 job 綠燈                       |
| P0E-T02 | 建立 Phase 0 禁止項自動阻擋規則（路徑/關鍵字/輸出型態）                       | verify | P0E-T01                   | CI guard job                               | 注入違規樣本時 pipeline 失敗         |
| P0E-T03 | 明確排除 design/token/visual regression 檢查                                  | config | P0E-T01                   | workflow exclusions                        | CI 不包含禁用檢查                    |
| P0F-T01 | 建立 portal Netlify preview wiring                                            | setup  | P0E-T01                   | portal deploy config                       | preview deploy 成功                  |
| P0F-T02 | 建立 storybook Netlify preview wiring                                         | setup  | P0E-T01                   | storybook deploy config                    | preview deploy 成功                  |
| P0F-T03 | 加入 production deploy 禁止控制                                               | verify | P0F-T01, P0F-T02          | deploy guard config                        | production 觸發次數維持 0            |

## Dependency Graph

```text
P0A-T01 -> P0A-T02 -> P0A-T03
P0A-T03 -> P0B-T01 -> P0B-T02
P0A-T03 -> P0B-T03 -> P0C-T01
P0A-T03 -> P0B-T03 -> P0C-T02
P0B-T01 -> P0D-T01 -> P0D-T04
P0B-T01 -> P0D-T02 -> P0D-T04
P0B-T01 -> P0D-T03 -> P0D-T04
P0D-T04 + P0C-T01 + P0C-T02 -> P0E-T01 -> P0E-T02
P0E-T01 -> P0E-T03
P0E-T01 -> P0F-T01
P0E-T01 -> P0F-T02
P0F-T01 + P0F-T02 -> P0F-T03
```

## Critical Path Analysis

### 最長依賴鏈（Critical Path）

P0A-T01 -> P0A-T02 -> P0A-T03 -> P0B-T03 -> P0C-T01 -> P0E-T01 -> P0F-T01 -> P0F-T03

### 必須 Sequential 的任務

- P0A-T01, P0A-T02, P0A-T03（bootstrap 前置）
- P0E-T01 需等待 D/C 階段最小可驗證輸出
- P0F-T03 需等待兩條 deployment wiring 完成

### 可 Parallel 的任務

- Group A：P0B-T01 與 P0B-T03（共同依賴 P0A-T03）
- Group B：P0C-T01 與 P0C-T02（共同依賴 P0B-T03）
- Group C：P0D-T01、P0D-T02、P0D-T03（共同依賴 P0B-T01）
- Group D：P0F-T01 與 P0F-T02（共同依賴 P0E-T01）

## Execution Order List

1. P0A-T01
2. P0A-T02
3. P0A-T03
4. P0B-T01, P0B-T03（parallel）
5. P0B-T02
6. P0C-T01, P0C-T02（parallel）
7. P0D-T01, P0D-T02, P0D-T03（parallel）
8. P0D-T04
9. P0E-T01
10. P0E-T02, P0E-T03（可並行但建議先 T02）
11. P0F-T01, P0F-T02（parallel）
12. P0F-T03

## Verification Strategy

- Local 驗證：`pnpm install` -> `pnpm lint` -> `pnpm typecheck` -> `pnpm build` -> `pnpm --filter storybook build`
- CI 驗證：workflow 必須在空殼內容全綠，且違規內容可被 guard job 阻擋
- 部署驗證：僅 preview 成功，production 禁止觸發

## Constitution Check (Post-Design Re-check)

- Re-check 結果：PASS（含 phase-based defer）
- Deferred controls（已在 spec 明示）：design validation、token validation、visual regression
- Defer 合理性：本階段目標為 infrastructure bootstrap，後續 phase 將啟用完整 design compliance 測試鏈

## Complexity Tracking

| Violation                                                    | Why Needed                                  | Simpler Alternative Rejected Because                |
| ------------------------------------------------------------ | ------------------------------------------- | --------------------------------------------------- |
| 原則 VII 要求完整 design compliance CI，Phase 0 暫緩部分檢查 | 遵守 spec 的 phase 邊界與「純基礎建設」目標 | 若提前啟用，將迫使導入 Phase 1/4 能力，違反範圍限制 |

## Implementation Alignment (2026-05-15)

### Delivered Artifacts

- Root bootstrap: `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `.nvmrc`, `.npmrc`, `.gitignore`
- Shared config packages:
  - `packages/tsconfig/base.json`
  - `packages/eslint-config/index.js`
  - `packages/tailwind/tailwind.config.ts`
  - `tooling/prettier/prettier.config.cjs`
- App shells:
  - `apps/portal/app/layout.tsx`, `apps/portal/app/page.tsx`, `apps/portal/app/docs/page.tsx`
  - `apps/storybook/.storybook/main.ts`, `apps/storybook/src/empty.stories.tsx`
- CI/CD and deployment wiring:
  - `.github/workflows/phase0-foundation-ci.yml`
  - `.github/workflows/netlify-preview.yml`
  - `tooling/deploy/netlify/portal.toml`, `tooling/deploy/netlify/storybook.toml`

### Local Script-Based Validation

- PASS: `node tooling/verify/workspace-linking.mjs`
- PASS: `node tooling/verify/turbo-foundation.mjs`
- PASS: `node tooling/verify/app-shell-boundary.mjs`
- PASS: `node tooling/ci/phase0-guard.mjs`
- PASS: `node tooling/deploy/preview-only-guard.mjs`

### Remaining Environment-Dependent Validation

- Pending in pnpm-capable environment: `pnpm install`, `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm --filter @trendlink/storybook build`
