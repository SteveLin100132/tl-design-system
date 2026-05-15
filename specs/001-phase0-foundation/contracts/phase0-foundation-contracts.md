# Contracts: Phase 0 Foundation（MUST 對齊）

本文件定義 Phase 0 可機器驗證的契約，作為 tasks 與 CI gate 的依據。

## Contract A: Monorepo Structure Contract

### Required Paths

- `apps/portal`
- `apps/storybook`
- `packages/ui`
- `packages/tokens`
- `packages/utils`
- `packages/icons`
- `packages/tailwind`
- `packages/eslint-config`
- `packages/tsconfig`
- `registry`
- `tooling`

### Acceptance

- 所有路徑存在且可被 workspace 掃描。
- `pnpm install` 可完成工作區連結。

## Contract B: Package Boundary Contract

### Rules

- `packages/ui` 只能提供 export 結構，不能有元件實作。
- `packages/tokens` 只能有 schema placeholder，不得有 token 值。
- 其他 packages 必須可建置、可匯入、無業務邏輯。

### Acceptance

- `pnpm -r build` 可對 package 執行。
- design compliance 腳本不可檢出 UI implementation 或 token values。

## Contract C: Application Shell Contract

### Portal

- 必須有 App Router skeleton。
- 必須有 landing skeleton。
- 必須有 `/docs` placeholder。
- 必須有 base layout。

### Storybook

- 必須可啟動 baseline。
- 必須有 empty component index。
- 不得有 real component stories。

### Acceptance

- `pnpm --filter portal dev` 與 `pnpm --filter @trendlink/storybook dev` 可啟動。

## Contract D: Test Baseline Contract

### Required Test Types

- unit test（Vitest + RTL）
- Storybook interaction test
- visual regression test（含 A11y 斷言）
- design compliance test

### Acceptance

- `pnpm test` 可執行並通過。
- `pnpm --filter @trendlink/storybook test-storybook` 可執行並通過。
- `pnpm run test:visual` 可執行並通過。
- `pnpm run design:compliance` 可執行並通過。

## Contract E: CI Compliance Contract

### Required Jobs

- lint
- typecheck
- workspace build
- unit test
- storybook build
- interaction test
- visual regression
- design compliance

### Merge Policy

- 任一必跑 job 失敗即阻擋 merge。
- CI 必須保留違規證據輸出（job log 或 artifact）。

## Contract F: Architecture Guard Contract

### Guard Inputs

- path rules
- keyword rules
- artifact type rules

### Guard Outcome

- 發現 Phase 0 禁止輸出時，CI 必須 fail 並阻擋 merge。

## Contract G: Deployment Contract

### Targets

- Netlify portal preview
- Netlify storybook preview

### Constraints

- preview only
- no production deploy
- empty build deploy allowed

### Acceptance

- 兩個 preview 目標可部署成功。
- production deploy 觸發次數為 0。

## Contract H: Environment Policy Contract

### Rules

- Node 主版本鎖定
- pnpm 主版本鎖定
- 修訂版可浮動
- 本地與 CI 使用一致策略

### Acceptance

- 本地與 CI 執行命令結果不因版本漂移而分歧。
