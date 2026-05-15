# Phase 0 Data Model: Foundation 基礎建設（MUST 對齊）

## Entities

### 1) WorkspaceUnit

- Purpose: 定義 monorepo 中可管理單元（app/package/registry/tooling）。
- Fields:
  - id: string（例如 `apps/portal`）
  - kind: enum（app | package | registry | tooling）
  - path: string
  - buildable: boolean
  - importable: boolean
  - phase0_allowed: boolean
- Validation Rules:
  - `kind=package` 必須位於 `packages/*`。
  - 不得包含真正 design system 實作內容。

### 2) PackageBaseline

- Purpose: 描述 package 在 Phase 0 的空殼就緒狀態。
- Fields:
  - package_name: enum（ui | tokens | utils | icons | tailwind | eslint-config | tsconfig）
  - export_mode: enum（placeholder-only | config-only | schema-only）
  - has_business_logic: boolean
  - has_token_values: boolean
  - has_ui_implementation: boolean
- Validation Rules:
  - `ui.export_mode=placeholder-only`
  - `tokens.export_mode=schema-only` 且 `has_token_values=false`
  - 所有 package `has_business_logic=false`

### 3) AppShell

- Purpose: 描述 portal/storybook 的最小可啟動殼層。
- Fields:
  - app_name: enum（portal | storybook）
  - routes_or_index: string[]
  - layout_present: boolean
  - contains_real_ui: boolean
  - startable: boolean
- Validation Rules:
  - portal 必須有 root + `/docs` placeholder
  - storybook 必須有 empty component index
  - `contains_real_ui=false`

### 4) TestSuite

- Purpose: 描述憲章 MUST 測試集合與狀態。
- Fields:
  - unit_test_enabled: boolean
  - interaction_test_enabled: boolean
  - visual_regression_enabled: boolean
  - accessibility_assertions_enabled: boolean
  - design_compliance_test_enabled: boolean
  - status: enum（pass | fail | pending）
- Validation Rules:
  - 五個 enabled 欄位在 Phase 0 皆需為 true
  - 任一 fail 皆不可標記為 merge-ready

### 5) PipelineCheckSuite

- Purpose: 定義 CI 必跑檢查與阻擋策略。
- Fields:
  - required_checks: string[]
  - guard_rules: string[]
  - merge_blocking: boolean
  - status: enum（pass | fail）
- Required Checks:
  - lint
  - typecheck
  - workspace build
  - unit test
  - storybook build
  - interaction test
  - visual regression
  - design compliance
- Validation Rules:
  - required checks 全部必須通過
  - `merge_blocking=true`

### 6) DeploymentTarget

- Purpose: 描述部署目標與環境限制。
- Fields:
  - target_name: enum（portal-preview | storybook-preview）
  - platform: enum（netlify）
  - environment: enum（preview）
  - production_enabled: boolean
- Validation Rules:
  - `production_enabled=false`
  - preview 必須可成功部署空殼基線

### 7) EnvironmentPolicy

- Purpose: 描述本地與 CI 執行環境一致性。
- Fields:
  - node_major_locked: boolean
  - pnpm_major_locked: boolean
  - patch_floating_allowed: boolean
  - applied_in_ci: boolean
- Validation Rules:
  - 以上欄位在 Phase 0 皆需為 true

## Relationships

- WorkspaceUnit(1) -> PackageBaseline(0..1)
- WorkspaceUnit(1) -> AppShell(0..1)
- TestSuite(1) -> AppShell(n)
- PipelineCheckSuite(1) -> TestSuite(1)
- DeploymentTarget(n) -> AppShell(1)
- EnvironmentPolicy(1) -> PipelineCheckSuite(1)

## State Transitions

### TestSuite

- draft -> runnable -> ci-enforced
- Transition Rules:
  - runnable: 本地可執行 unit/interaction/visual/compliance
  - ci-enforced: CI workflow 已接入且可阻擋 merge

### PipelineCheckSuite

- draft -> active -> enforced
- Transition Rules:
  - active: workflow 已建立並可觸發
  - enforced: 任一 MUST 檢查失敗可確實阻擋 merge

### DeploymentTarget

- unconfigured -> preview-wired -> preview-verified
- Transition Rules:
  - preview-wired: 部署配置完成且 production guard 啟用
  - preview-verified: preview 部署成功
