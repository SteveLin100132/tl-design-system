# Contracts: Phase 0 Foundation

本文件定義 Phase 0 對外可驗證介面契約，供 tasks 與實作驗收使用。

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

- 所有路徑存在。
- workspace 可被 pnpm 正確解析。

## Contract B: Package Boundary Contract

### Rules

- `packages/ui`: export structure only
- `packages/tokens`: schema placeholder only, no token values
- 其他 packages: buildable + importable + no business logic

### Acceptance

- `pnpm -r build` 可對 package 執行。
- 靜態檢查不得發現 UI implementation 或 token values。

## Contract C: Application Shell Contract

### Portal

- 必須有 App Router skeleton
- 必須有 landing skeleton
- 必須有 `/docs` placeholder
- 必須有 base layout

### Storybook

- 必須可啟動 baseline
- 必須有 empty component index
- 不得有 real component stories

### Acceptance

- `pnpm --filter portal dev` 與 `pnpm --filter storybook dev` 可啟動。

## Contract D: Build & Quality Contract

### Required Checks

- lint
- typecheck
- workspace build
- storybook build

### Quality Rules

- TypeScript strict mode
- no implicit any
- ESLint pass
- Prettier enforced
- no unused dependencies

### Acceptance

- 本地與 CI 均可通過上述檢查。

## Contract E: CI Guard Contract

### Guard Inputs

- path rules
- keyword rules
- artifact type rules

### Guard Outcome

- 發現 Phase 0 禁止內容時，CI 必須 fail 並阻擋 merge。

### Explicitly Disabled in Phase 0

- design validation
- token validation
- visual regression

## Contract F: Deployment Contract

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

## Contract G: Environment Policy Contract

### Rules

- Node major locked
- pnpm major locked
- patch floating allowed
- policy applied in local and CI

### Acceptance

- 本地與 CI 版本策略一致，無版本漂移造成的檢查差異。
