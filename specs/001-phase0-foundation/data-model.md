# Phase 0 Data Model: Foundation 基礎建設

## Entities

### 1) WorkspaceUnit

- Purpose: 定義 monorepo 中可管理單元（app/package/registry/tooling）。
- Fields:
  - id: string（唯一識別，例如 `apps/portal`）
  - kind: enum（app | package | registry | tooling）
  - path: string
  - buildable: boolean
  - importable: boolean
  - phase0_allowed: boolean
- Validation Rules:
  - `kind=package` 時必須出現在 `packages/*` 目錄。
  - Phase 0 僅允許基礎建設性輸出，不得含 UI/design 邏輯。

### 2) PackageBaseline

- Purpose: 描述每個 package 的 Phase 0 空殼狀態。
- Fields:
  - package_name: enum（ui/tokens/utils/icons/tailwind/eslint-config/tsconfig）
  - export_mode: enum（placeholder-only | config-only | schema-only）
  - has_business_logic: boolean
  - has_token_values: boolean
  - has_ui_implementation: boolean
- Validation Rules:
  - `ui` 必須 `export_mode=placeholder-only`。
  - `tokens` 必須 `export_mode=schema-only` 且 `has_token_values=false`。
  - 所有 package 皆需 `has_business_logic=false`。

### 3) AppShell

- Purpose: 描述 portal/storybook 的最小可啟動殼層。
- Fields:
  - app_name: enum（portal | storybook）
  - routes_or_index: string[]
  - layout_present: boolean
  - contains_real_ui: boolean
  - startable: boolean
- Validation Rules:
  - `portal` 必須包含 root 與 `/docs` placeholder。
  - `storybook` 必須提供 empty component index。
  - `contains_real_ui` 必須為 false。

### 4) PipelineCheckSuite

- Purpose: 定義 CI 必跑與必禁檢查。
- Fields:
  - required_checks: string[]（lint/typecheck/build/storybook-build）
  - blocked_checks: string[]（design-validation/token-validation/visual-regression）
  - guard_rules: string[]（path/keyword/artifact）
  - status: enum（pass | fail）
- Validation Rules:
  - required_checks 需全部成功。
  - blocked_checks 在 Phase 0 不得被啟用。

### 5) DeploymentTarget

- Purpose: 描述部署目標與環境限制。
- Fields:
  - target_name: enum（portal-preview | storybook-preview）
  - platform: enum（netlify）
  - environment: enum（preview）
  - production_enabled: boolean
- Validation Rules:
  - `production_enabled=false`。
  - 必須可部署空白基線建置。

### 6) EnvironmentPolicy

- Purpose: 描述執行環境一致性策略。
- Fields:
  - node_major_locked: boolean
  - pnpm_major_locked: boolean
  - patch_floating_allowed: boolean
  - applied_in_ci: boolean
- Validation Rules:
  - 四個欄位在本階段均需為 true。

## Relationships

- WorkspaceUnit(1) -> PackageBaseline(0..1)
- WorkspaceUnit(1) -> AppShell(0..1)
- PipelineCheckSuite(1) -> WorkspaceUnit(n)
- DeploymentTarget(n) -> AppShell(1)
- EnvironmentPolicy(1) -> PipelineCheckSuite(1)

## State Transitions

### WorkspaceUnit

- planned -> scaffolded -> buildable -> ci-verified
- 轉移條件:
  - scaffolded: 目錄與基礎檔案建立完成
  - buildable: 本地 build/typecheck 可通過
  - ci-verified: CI required checks 全綠

### DeploymentTarget

- unconfigured -> preview-wired -> preview-verified
- 轉移條件:
  - preview-wired: Netlify 設定完成且禁 production
  - preview-verified: preview 部署成功

### PipelineCheckSuite

- draft -> active -> enforced
- 轉移條件:
  - active: workflow 已建立且可執行
  - enforced: guard rules 可確實阻擋違規內容
