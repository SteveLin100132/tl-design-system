# Implementation Plan: Phase 0 Foundation 基礎建設（憲章 MUST 對齊）

**Branch**: `[001-before-specify-hook]` | **Date**: 2026-05-15 | **Spec**: `/specs/001-phase0-foundation/spec.md`

**Input**: Feature specification from `/specs/001-phase0-foundation/spec.md`

## Summary

本計畫針對 Phase 0 重新對齊憲章 MUST 條款，特別是測試完整性與 CI/CD 設計合規性。
本次規劃維持「不落地 design system implementation」邊界，但要求建立並啟用最低可執行的測試與合規檢查骨架，確保 PR 合併關卡符合憲章。

## Technical Context

**Language/Version**: TypeScript 5.x（strict mode）、Node.js 20.x（主版本鎖定）、pnpm 9.x（主版本鎖定）

**Primary Dependencies**: pnpm workspace、turborepo、Next.js App Router（portal shell）、Storybook 8.x（baseline）、ESLint、Prettier、Tailwind、Vitest、React Testing Library、Playwright（視覺回歸與 A11y）

**Storage**: N/A（本階段無業務資料儲存）

**Testing**: Vitest + React Testing Library、Storybook 互動測試、Playwright 視覺回歸 + 可存取性檢查、design compliance 檢查

**Target Platform**: Web monorepo（本地開發 + GitHub Actions CI + Netlify Preview）

**Project Type**: Monorepo frontend infrastructure platform

**Performance Goals**:

- 安裝成功率 >= 95%
- 全 workspace build 成功率 100%
- portal/storybook 於 5 分鐘內可啟動基線殼層

**Constraints**:

- Phase 0 禁止實作真實 UI 元件、設計 token 值、registry 功能邏輯
- CI 必須包含測試與設計合規關卡（MUST）
- 只允許 Preview 部署，不啟用正式環境部署
- turborepo 僅使用本地與 CI 快取，不使用外部遠端快取

**Scale/Scope**:

- Apps: 2（portal, storybook）
- Packages: 7（ui, tokens, utils, icons, tailwind, eslint-config, tsconfig）
- Pipeline 類型: lint/typecheck/build/unit test/storybook build/interaction/visual regression/design compliance

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Design Gate 評估

- Gate 1 - 架構一致性（原則 II）: PASS
  - 使用既定 monorepo 與工具鏈，不新增偏離架構。
- Gate 2 - 測試完整性（原則 VI）: PASS
  - 規劃已納入 Vitest、RTL、Storybook interaction、視覺回歸、design compliance。
- Gate 3 - CI/CD 設計合規（原則 VII）: PASS
  - CI 設定規劃包含單元測試、視覺回歸、設計合規檢查與阻擋 merge。
- Gate 4 - 語言規範（原則 XI）: PASS
  - 規劃與輸出文件使用繁體中文。
- Gate 5 - Phase 邊界治理（原則 I, III, XII）: PASS
  - 雖增加測試與合規檢查，但不增加 design system 功能落地。

### Spec 對齊決策

- 決策: 憲章屬最高規範，規劃以 MUST 條款為優先。
- 影響: 現行 spec 中「Phase 0 不強制 design validation/token validation/visual regression」需在後續同步修訂，以消除規格衝突。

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
```

**Structure Decision**: 維持既有 monorepo 結構，新增測試與合規腳本落在 `tooling/`、CI workflow 與 storybook 測試接線，不引入新子系統。

## Execution Phases

### Phase 0A：Repository Bootstrap

- 目標：確立可安裝、可編排、可驗證的基礎骨架。
- 交付：workspace、turbo pipeline、版本鎖定策略。

### Phase 0B：Workspace & Package Initialization

- 目標：建立 apps/packages 空殼與可匯入邊界。
- 交付：placeholder package 與 app 工作區。

### Phase 0C：Application Shell Setup

- 目標：建立 portal/storybook 可啟動殼層。
- 交付：portal skeleton、docs placeholder、storybook empty index。

### Phase 0D：Quality & Test Baseline

- 目標：建立憲章要求的測試骨架。
- 交付：Vitest/RTL 基線、Storybook interaction 基線、Playwright 視覺回歸基線、design compliance 檢查腳本。

### Phase 0E：CI/CD Compliance

- 目標：把 MUST 關卡接入 CI 並阻擋違規 merge。
- 交付：CI jobs（lint/typecheck/build/test/storybook/visual/design compliance）、guard fail-fast。

### Phase 0F：Preview Deployment

- 目標：維持 Preview only 部署策略。
- 交付：portal/storybook Preview wiring 與 production 禁止規則。

## Task Graph

| Task ID | Description                         | Type   | Dependencies     | Output Artifact              | Verification Method                                       |
| ------- | ----------------------------------- | ------ | ---------------- | ---------------------------- | --------------------------------------------------------- |
| P0A-T01 | 建立 root 目錄與 workspace 定義     | setup  | -                | root scaffolding             | `pnpm install`                                            |
| P0A-T02 | 建立 turbo pipeline 與版本鎖定      | config | P0A-T01          | `turbo.json`, version policy | `pnpm turbo run build --dry`                              |
| P0B-T01 | 建立 packages/apps 空殼             | setup  | P0A-T02          | `apps/*`, `packages/*`       | `pnpm -r list`                                            |
| P0C-T01 | 建立 portal/storybook shell         | build  | P0B-T01          | app skeletons                | `pnpm --filter portal dev`, `pnpm --filter storybook dev` |
| P0D-T01 | 建立 Vitest + RTL baseline          | test   | P0C-T01          | test setup files             | `pnpm test`                                               |
| P0D-T02 | 建立 Storybook interaction baseline | test   | P0C-T01          | interaction test config      | `pnpm --filter @trendlink/storybook test-storybook`       |
| P0D-T03 | 建立視覺回歸與 A11y baseline        | test   | P0C-T01          | Playwright scripts           | `pnpm run test:visual`                                    |
| P0D-T04 | 建立 design compliance 檢查         | verify | P0C-T01          | compliance scripts           | `pnpm run design:compliance`                              |
| P0E-T01 | CI 接入 lint/typecheck/build        | verify | P0D-T01          | workflow jobs                | GitHub Actions pass                                       |
| P0E-T02 | CI 接入 unit/interaction/visual     | verify | P0D-T02, P0D-T03 | workflow jobs                | GitHub Actions pass                                       |
| P0E-T03 | CI 接入 design compliance gate      | verify | P0D-T04          | merge blocking gate          | 注入違規樣本時 CI fail                                    |
| P0F-T01 | 建立 preview-only deploy wiring     | setup  | P0E-T01          | netlify preview configs      | preview deploy success                                    |
| P0F-T02 | 建立 production deploy guard        | verify | P0F-T01          | deploy guard script          | production trigger count = 0                              |

## Dependency Graph

```text
P0A-T01 -> P0A-T02 -> P0B-T01 -> P0C-T01
P0C-T01 -> P0D-T01 -> P0E-T01
P0C-T01 -> P0D-T02 -> P0E-T02
P0C-T01 -> P0D-T03 -> P0E-T02
P0C-T01 -> P0D-T04 -> P0E-T03
P0E-T01 -> P0F-T01 -> P0F-T02
```

## Critical Path Analysis

最長鏈：P0A-T01 -> P0A-T02 -> P0B-T01 -> P0C-T01 -> P0D-T04 -> P0E-T03 -> P0F-T01 -> P0F-T02

## Verification Strategy

- Local: `pnpm install` -> `pnpm lint` -> `pnpm typecheck` -> `pnpm build` -> `pnpm test` -> `pnpm --filter @trendlink/storybook test-storybook` -> `pnpm run test:visual` -> `pnpm run design:compliance`
- CI: 所有上述檢查都必須執行，任一 design compliance 或視覺回歸失敗即阻擋 merge。
- Deployment: 僅 Preview 成功，Production 禁止觸發。

## Constitution Check (Post-Design Re-check)

- Re-check 結果：PASS
- 測試完整性：PASS（unit/interaction/visual/design compliance 已納入）
- CI/CD 合規：PASS（所有 MUST 關卡已規劃入 CI）
- Phase 邊界：PASS（僅建立基線，不落地真實設計系統功能）

## Complexity Tracking

| Violation                          | Why Needed                         | Simpler Alternative Rejected Because            |
| ---------------------------------- | ---------------------------------- | ----------------------------------------------- |
| Spec FR-014 與憲章原則 VI/VII 衝突 | 憲章為最高優先，需以 MUST 合規為主 | 保留 defer 會造成合規性長期失真且與憲章直接矛盾 |

## Implementation Alignment (2026-05-15)

### Delivered Artifacts

- 測試基線：`vitest.workspace.ts`, `vitest.config.ts`, `tooling/test/vitest.setup.ts`
- 視覺回歸基線：`playwright.config.ts`, `tooling/test/playwright.setup.ts`, `tests/visual/shell-visual.spec.ts`
- 合規守門：`tooling/ci/design-compliance.mjs`, `tooling/ci/phase0-guard.mjs`, `tooling/deploy/preview-only-guard.mjs`
- 測試樣本：`tests/unit/*`, `tests/integration/*`, `apps/storybook/src/empty.interaction.test.ts`
- CI workflow MUST 對齊：`.github/workflows/phase0-foundation-ci.yml`

### Local Validation Record

- PASS: `pnpm test`
- PASS: `pnpm storybook:test`
- PASS: `pnpm test:visual`
- PASS: `pnpm design:compliance`
- PASS: `pnpm guard:phase0`
- PASS: `pnpm verify:preview-only`

### Risk Note

- 本地執行環境目前為 Node 22，與專案規定 Node 20.x 存在 engine warning；CI 已固定 Node 20 以維持正式驗證一致性。
