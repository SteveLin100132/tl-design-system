# Tasks: Phase 0 Foundation 基礎建設（MUST 對齊）

**Input**: Design documents from `/specs/001-phase0-foundation/`

**Prerequisites**: plan.md（required）, spec.md（required）, research.md, data-model.md, contracts/, quickstart.md

**Tests**: 本版明確加入可機器驗證的測試任務（unit、interaction、visual regression、design compliance）。

**Organization**: 以 user story 分組，確保可獨立實作與獨立驗證。

## Phase 1: Setup（Shared Infrastructure）

**Purpose**: 建立可執行任務與測試的 monorepo 基線。

- [X] T001 建立 root workspace 腳本與依賴定義於 `package.json`
- [X] T002 建立 workspace 掃描設定於 `pnpm-workspace.yaml`
- [X] T003 建立 turborepo pipeline 基線於 `turbo.json`
- [X] T004 [P] 鎖定 Node 與 pnpm 主版本策略於 `.nvmrc` 與 `.npmrc`
- [X] T005 [P] 建立共用目錄與占位檔於 `apps/.gitkeep`, `packages/.gitkeep`, `registry/.gitkeep`, `tooling/.gitkeep`
- [X] T006 建立 root 驗證命令入口於 `package.json`

---

## Phase 2: Foundational（Blocking Prerequisites）

**Purpose**: 完成所有故事共用的設定、測試框架與 gate 腳手架。

**⚠️ CRITICAL**: 本階段完成前不得開始任何 User Story 任務。

- [X] T007 建立 TypeScript strict 共享設定於 `packages/tsconfig/base.json` 與 `packages/tsconfig/package.json`
- [X] T008 建立 ESLint 共享設定於 `packages/eslint-config/index.js` 與 `packages/eslint-config/package.json`
- [X] T009 [P] 建立 Prettier 基線設定於 `tooling/prettier/prettier.config.cjs`
- [X] T010 [P] 建立 Tailwind token-ready 基線於 `packages/tailwind/tailwind.config.ts` 與 `packages/tailwind/package.json`
- [X] T011 建立 Vitest workspace 與共用 setup 於 `vitest.workspace.ts` 與 `tooling/test/vitest.setup.ts`
- [X] T012 建立 Playwright 視覺回歸設定於 `playwright.config.ts` 與 `tooling/test/playwright.setup.ts`
- [X] T013 建立 design compliance 檢查腳本於 `tooling/ci/design-compliance.mjs`
- [X] T014 建立 Phase 0 邊界阻擋腳本於 `tooling/ci/phase0-guard.mjs`

**Checkpoint**: Foundation ready，可開始 user story 任務。

---

## Phase 3: User Story 1 - 建立可運行的 Monorepo 基線（Priority: P1）🎯 MVP

**Goal**: 完成可安裝、可連結、可建置、可驗證的工作區基線。

**Independent Test**: 執行 `pnpm install`, `pnpm build`, `pnpm test --filter workspace`，驗證 linking 與 build graph。

### Tests for User Story 1

- [X] T015 [P] [US1] 建立 workspace linking 單元測試於 `tests/unit/workspace-linking.test.ts`
- [X] T016 [P] [US1] 建立 turbo 任務圖單元測試於 `tests/unit/turbo-foundation.test.ts`
- [X] T017 [US1] 建立 package 邊界驗證測試於 `tests/unit/package-boundary.test.ts`

### Implementation for User Story 1

- [X] T018 [P] [US1] 建立 `ui` 空匯出結構於 `packages/ui/src/index.ts` 與 `packages/ui/package.json`
- [X] T019 [P] [US1] 建立 `tokens` schema placeholder 於 `packages/tokens/src/schema.ts` 與 `packages/tokens/package.json`
- [X] T020 [P] [US1] 建立 `utils` 空殼於 `packages/utils/src/index.ts` 與 `packages/utils/package.json`
- [X] T021 [P] [US1] 建立 `icons` 空殼於 `packages/icons/src/index.ts` 與 `packages/icons/package.json`
- [X] T022 [US1] 補齊 package build/lint/typecheck 命令於 `packages/ui/package.json`, `packages/tokens/package.json`, `packages/utils/package.json`, `packages/icons/package.json`

**Checkpoint**: US1 可獨立驗證 monorepo 基線能力。

---

## Phase 4: User Story 2 - 初始化空白應用殼層（Priority: P2）

**Goal**: 建立可啟動且可被測試的 portal/storybook 空殼。

**Independent Test**: 執行 `pnpm --filter @trendlink/portal dev`, `pnpm --filter @trendlink/storybook dev`, `pnpm --filter @trendlink/storybook test-storybook`。

### Tests for User Story 2

- [X] T023 [P] [US2] 建立 portal shell 整合測試於 `tests/integration/portal-shell.spec.ts`
- [X] T024 [P] [US2] 建立 storybook shell 整合測試於 `tests/integration/storybook-shell.spec.ts`
- [X] T025 [P] [US2] 建立 Storybook interaction 測試於 `apps/storybook/src/empty.interaction.test.ts`
- [X] T026 [P] [US2] 建立殼層視覺回歸測試於 `tests/visual/shell-visual.spec.ts`

### Implementation for User Story 2

- [X] T027 [US2] 初始化 portal 殼層設定於 `apps/portal/package.json`, `apps/portal/tsconfig.json`, `apps/portal/next.config.mjs`
- [X] T028 [US2] 建立 portal skeleton 頁面於 `apps/portal/app/layout.tsx`, `apps/portal/app/page.tsx`, `apps/portal/app/docs/page.tsx`
- [X] T029 [US2] 初始化 storybook 基線設定於 `apps/storybook/package.json`, `apps/storybook/.storybook/main.ts`, `apps/storybook/.storybook/preview.ts`
- [X] T030 [US2] 建立空元件索引與 stories 於 `apps/storybook/src/index.ts` 與 `apps/storybook/src/empty.stories.tsx`
- [X] T031 [US2] 建立 app shell 邊界驗證腳本於 `tooling/verify/app-shell-boundary.mjs`
- [X] T032 [US2] 補齊 portal/storybook 啟動與測試命令於 `apps/portal/package.json` 與 `apps/storybook/package.json`

**Checkpoint**: US2 可獨立驗證 app shell 與 interaction/visual 測試基線。

---

## Phase 5: User Story 3 - 建立基礎品質關卡與部署占位設定（Priority: P3）

**Goal**: 建立可機器驗證的 CI gate 與 preview-only 部署守門。

**Independent Test**: 在 PR CI 中驗證 lint/typecheck/build/test/interaction/visual/design-compliance 全通過，且 production deploy 被阻擋。

### Tests for User Story 3

- [X] T033 [P] [US3] 建立 CI gate smoke 測試於 `tests/integration/ci-gate.spec.ts`
- [X] T034 [P] [US3] 建立 design compliance 規則測試於 `tests/unit/design-compliance.test.ts`
- [X] T035 [P] [US3] 建立 phase0 guard 規則測試於 `tests/unit/phase0-guard.test.ts`
- [X] T036 [P] [US3] 建立 preview-only guard 測試於 `tests/unit/preview-only-guard.test.ts`

### Implementation for User Story 3

- [X] T037 [US3] 建立 CI workflow 主流程於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T038 [US3] 在 CI 接入 lint/typecheck/build/unit test/storybook build 於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T039 [US3] 在 CI 接入 interaction/visual regression/design compliance 於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T040 [US3] 在 CI 接入 phase0 guard 與 fail-fast gate 於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T041 [P] [US3] 建立 Netlify portal preview 設定於 `tooling/deploy/netlify/portal.toml`
- [X] T042 [P] [US3] 建立 Netlify storybook preview 設定於 `tooling/deploy/netlify/storybook.toml`
- [X] T043 [US3] 建立 production deploy 阻擋腳本與 workflow 接線於 `tooling/deploy/preview-only-guard.mjs` 與 `.github/workflows/netlify-preview.yml`

**Checkpoint**: US3 可獨立驗證 CI gate 與 preview-only deploy 策略。

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: 收斂文件、檢核清單與最終可追溯性。

- [X] T044 [P] 更新開發路線與 gate 說明於 `docs/development-roadmap.md`
- [X] T045 更新快速驗證手冊於 `specs/001-phase0-foundation/quickstart.md`
- [X] T046 [P] 回寫 plan/tasks 一致性說明於 `specs/001-phase0-foundation/plan.md`
- [X] T047 更新需求檢核記錄於 `specs/001-phase0-foundation/checklists/requirements.md`
- [X] T048 執行並記錄最終 smoke 結果於 `specs/001-phase0-foundation/checklists/requirements.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- Phase 1（Setup）: 可立即開始
- Phase 2（Foundational）: 依賴 Phase 1，且阻塞所有 user stories
- Phase 3（US1）: 依賴 Phase 2
- Phase 4（US2）: 依賴 Phase 2 與 US1 基線能力
- Phase 5（US3）: 依賴 Phase 2、US1、US2
- Phase 6（Polish）: 依賴 US1、US2、US3 全部完成

### User Story Dependencies

- US1（P1）: 無其他故事依賴，為 MVP 入口
- US2（P2）: 依賴 US1 的 workspace 與 app 基線
- US3（P3）: 依賴 US1 與 US2 產出的可測試輸出

### Task Dependency Graph（Critical Flow）

- T001 -> T002 -> T003 -> T006
- T006 -> T007 -> T011 -> T015
- T006 -> T008 -> T017
- T006 -> T010 -> T013 -> T034
- T007 + T008 + T009 + T010 + T011 + T012 + T013 + T014 -> T018
- T018 + T019 + T020 + T021 -> T022 -> T027
- T027 -> T028 -> T023
- T029 -> T030 -> T024 -> T025
- T026 + T031 + T032 -> T033
- T033 + T034 + T035 + T036 -> T037 -> T038 -> T039 -> T040
- T040 -> T041 + T042 -> T043 -> T044 -> T045 -> T046 -> T047 -> T048

---

## Parallel Opportunities

- Setup: T004 與 T005 可並行
- Foundational: T009, T010, T012 可並行
- US1: T015, T016, T018, T019, T020, T021 可並行
- US2: T023, T024, T025, T026 可並行
- US3: T033, T034, T035, T036 可並行；T041 與 T042 可並行
- Polish: T044 與 T046 可並行

---

## Parallel Example: User Story 1

```bash
Task: T015 tests/unit/workspace-linking.test.ts
Task: T016 tests/unit/turbo-foundation.test.ts
Task: T018 packages/ui/src/index.ts + packages/ui/package.json
Task: T019 packages/tokens/src/schema.ts + packages/tokens/package.json
```

## Parallel Example: User Story 2

```bash
Task: T023 tests/integration/portal-shell.spec.ts
Task: T024 tests/integration/storybook-shell.spec.ts
Task: T025 apps/storybook/src/empty.interaction.test.ts
Task: T026 tests/visual/shell-visual.spec.ts
```

## Parallel Example: User Story 3

```bash
Task: T033 tests/integration/ci-gate.spec.ts
Task: T034 tests/unit/design-compliance.test.ts
Task: T041 tooling/deploy/netlify/portal.toml
Task: T042 tooling/deploy/netlify/storybook.toml
```

---

## Implementation Strategy

### MVP First（US1 Only）

1. 完成 Phase 1 與 Phase 2
2. 完成 US1 測試與實作（T015-T022）
3. 驗證 workspace linking/build/test
4. US1 驗證通過後再進入 US2/US3

### Incremental Delivery

1. 先完成 Setup + Foundational，建立可測試底座
2. 交付 US1（monorepo 基線）
3. 交付 US2（app shell + interaction/visual baseline）
4. 交付 US3（CI gate + preview deploy）
5. 最後執行 Polish 並產出可追溯驗證紀錄

### Parallel Team Strategy

1. 團隊先共同完成 Phase 1/2
2. US1 完成後分工：
   開發者 A 負責 US2 測試與 app shell
   開發者 B 負責 US3 gate 測試與 CI workflow
   開發者 C 負責 deploy preview 與文件收斂

---

## Notes

- 所有任務均使用 checklist 格式：`- [X] Txxx [P] [USx] 描述 + 檔案路徑`
- Setup/Foundational/Polish 無 `[USx]` 標籤，User Story 階段皆有 `[USx]`
- 每個 user story 都有獨立測試任務與獨立驗收標準

