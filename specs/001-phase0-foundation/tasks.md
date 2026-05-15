# Tasks: Phase 0 Foundation 基礎建設

**Input**: Design documents from `/specs/001-phase0-foundation/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, quickstart.md

**Tests**: 本階段不新增單元測試或整合測試任務；僅實作規格明確要求的 lint/typecheck/build/storybook build 與 CI 驗證流程。

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: 建立 monorepo bootstrap 基線，讓 workspace 可被安裝與編排。

- [X] T001 建立基礎目錄骨架 `apps/`、`packages/`、`registry/`、`tooling/` 並加入必要占位檔於 `apps/.gitkeep`, `packages/.gitkeep`, `registry/.gitkeep`, `tooling/.gitkeep`
- [X] T002 建立 root workspace 腳本與基線設定於 `package.json`
- [X] T003 建立 pnpm workspace 定義於 `pnpm-workspace.yaml`
- [X] T004 建立 turborepo pipeline 基線於 `turbo.json`
- [X] T005 [P] 鎖定 Node 與 pnpm 主版本策略於 `.nvmrc` 與 `package.json`
- [X] T006 [P] 建立 pnpm 安裝與快取基線設定於 `.npmrc`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 完成所有 user stories 共用且阻塞後續實作的 shared config 與治理底座。

**⚠️ CRITICAL**: 本階段完成前不得開始任何 User Story 任務。

- [X] T007 建立 TypeScript strict shared config package 於 `packages/tsconfig/package.json` 與 `packages/tsconfig/base.json`
- [X] T008 建立 ESLint shared config package 於 `packages/eslint-config/package.json` 與 `packages/eslint-config/index.js`
- [X] T009 [P] 建立 Prettier 基線設定於 `tooling/prettier/prettier.config.cjs`
- [X] T010 [P] 建立 Tailwind base config（token-ready, no values）於 `packages/tailwind/package.json` 與 `packages/tailwind/tailwind.config.ts`
- [X] T011 建立 Phase 0 邊界阻擋腳本（路徑/關鍵字/輸出型態）於 `tooling/ci/phase0-guard.mjs`
- [X] T012 建立 workspace 共用檢查命令對映（lint/typecheck/build/storybook build）於 `package.json`

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - 建立可運行的 Monorepo 基線 (Priority: P1) 🎯 MVP

**Goal**: 完成可安裝、可連結、可建置、可平行執行且具快取能力的 monorepo 工作區基線。

**Independent Test**: 在乾淨環境執行 `pnpm install` 與全 workspace build，確認所有 Phase 0 工作區可參與且成功。

### Implementation for User Story 1

- [X] T013 [US1] 建立 portal/storybook 工作區占位定義於 `apps/portal/package.json` 與 `apps/storybook/package.json`
- [X] T014 [P] [US1] 建立 UI package 空匯出結構於 `packages/ui/package.json` 與 `packages/ui/src/index.ts`
- [X] T015 [P] [US1] 建立 tokens package schema placeholder 於 `packages/tokens/package.json` 與 `packages/tokens/src/schema.ts`
- [X] T016 [P] [US1] 建立 utils package 空殼於 `packages/utils/package.json` 與 `packages/utils/src/index.ts`
- [X] T017 [P] [US1] 建立 icons package 空殼於 `packages/icons/package.json` 與 `packages/icons/src/index.ts`
- [X] T018 [US1] 建立 workspace 相依連結驗證腳本於 `tooling/verify/workspace-linking.mjs`
- [X] T019 [US1] 建立 turbo 快取/平行/隔離建置驗證腳本於 `tooling/verify/turbo-foundation.mjs`
- [X] T020 [US1] 補齊各 package build/typecheck/lint scripts 於 `packages/ui/package.json`, `packages/tokens/package.json`, `packages/utils/package.json`, `packages/icons/package.json`

**Checkpoint**: User Story 1 可獨立驗證 monorepo 基線能力。

---

## Phase 4: User Story 2 - 初始化空白應用殼層 (Priority: P2)

**Goal**: 建立可啟動的 portal 與 storybook 空殼，不含任何真實 UI 或設計系統邏輯。

**Independent Test**: 分別啟動 portal 與 storybook，確認僅有 skeleton/placeholder 輸出。

### Implementation for User Story 2

- [X] T021 [US2] 初始化 Next.js App Router 殼層於 `apps/portal/package.json`, `apps/portal/tsconfig.json`, `apps/portal/next.config.mjs`
- [X] T022 [US2] 建立 portal 基礎 layout 與 landing skeleton 於 `apps/portal/app/layout.tsx` 與 `apps/portal/app/page.tsx`
- [X] T023 [US2] 建立 `/docs` placeholder route 於 `apps/portal/app/docs/page.tsx`
- [X] T024 [US2] 初始化 Storybook baseline 設定於 `apps/storybook/package.json`, `apps/storybook/.storybook/main.ts`, `apps/storybook/.storybook/preview.ts`
- [X] T025 [US2] 建立 empty component index 與空 stories 入口於 `apps/storybook/src/index.ts` 與 `apps/storybook/src/empty.stories.tsx`
- [X] T026 [P] [US2] 建立 app shell 邊界驗證腳本（禁止真實 UI/stories）於 `tooling/verify/app-shell-boundary.mjs`
- [X] T027 [US2] 補齊 portal/storybook 啟動與建置腳本於 `apps/portal/package.json` 與 `apps/storybook/package.json`

**Checkpoint**: User Story 2 可獨立驗證 app shell 可啟動且內容為空殼。

---

## Phase 5: User Story 3 - 建立基礎品質關卡與部署占位設定 (Priority: P3)

**Goal**: 建立可在空殼內容通過的 CI/CD 與 preview-only deployment wiring。

**Independent Test**: CI 執行 lint/typecheck/build/storybook build 全綠，並可完成 portal/storybook preview 部署且 production 不觸發。

### Implementation for User Story 3

- [X] T028 [US3] 建立 Phase 0 CI workflow 主流程於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T029 [US3] 在 CI 中接入 lint/typecheck/full build/storybook build job 於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T030 [US3] 在 CI 中接入 Phase 0 guard 阻擋規則於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T031 [US3] 明確排除 design validation/token validation/visual regression 於 `.github/workflows/phase0-foundation-ci.yml`
- [X] T032 [P] [US3] 建立 portal Netlify preview 設定於 `tooling/deploy/netlify/portal.toml`
- [X] T033 [P] [US3] 建立 storybook Netlify preview 設定於 `tooling/deploy/netlify/storybook.toml`
- [X] T034 [US3] 建立 preview-only production guard 腳本於 `tooling/deploy/preview-only-guard.mjs`
- [X] T035 [US3] 建立 preview deployment workflow 於 `.github/workflows/netlify-preview.yml`

**Checkpoint**: User Story 3 可獨立驗證 CI/CD 與 preview deployment wiring。

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: 收斂跨故事一致性、文檔與最終驗證。

- [X] T036 [P] 更新 Phase 0 開發與驗證說明於 `docs/development-roadmap.md`
- [X] T037 將最終驗證步驟回寫 quickstart 於 `specs/001-phase0-foundation/quickstart.md`
- [X] T038 [P] 補齊 tasks 與 plan 一致性說明於 `specs/001-phase0-foundation/plan.md`
- [X] T039 執行並記錄最終 smoke 檢查結果於 `specs/001-phase0-foundation/checklists/requirements.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: 可立即開始
- **Phase 2 (Foundational)**: 依賴 Phase 1 完成，且阻塞所有 user stories
- **Phase 3 (US1)**: 依賴 Phase 2 完成
- **Phase 4 (US2)**: 依賴 Phase 2 完成，並依賴 US1 提供的 workspace 基線
- **Phase 5 (US3)**: 依賴 Phase 2 完成，並依賴 US1/US2 提供可建置與可啟動輸出
- **Phase 6 (Polish)**: 依賴所有 user stories 完成

### User Story Dependencies

- **US1 (P1)**: 無其他故事依賴，為 MVP 入口
- **US2 (P2)**: 依賴 US1 的 monorepo/workspace 基線
- **US3 (P3)**: 依賴 US1 與 US2 已可建置與啟動

### Task Dependency Graph (Critical Flow)

- T001 -> T002 -> T003 -> T004
- T004 -> T007 -> T012
- T004 -> T008 -> T012
- T004 -> T009 -> T012
- T004 -> T010 -> T012
- T012 -> T013 -> T020
- T020 -> T021 -> T022 -> T023
- T020 -> T024 -> T025
- T023 + T025 -> T028 -> T029 -> T030 -> T031
- T031 -> T032 + T033 -> T034 -> T035
- T035 -> T036 -> T037 -> T038 -> T039

---

## Parallel Opportunities

### Setup / Foundational

- T005, T006 可並行
- T009, T010 可並行

### User Story 1

- T014, T015, T016, T017 可並行

### User Story 2

- T026 可與 T027 並行（在 T024/T025 之後）

### User Story 3

- T032, T033 可並行

### Polish

- T036, T038 可並行

---

## Parallel Example: User Story 1

```bash
# 可同時進行的 US1 任務：
Task: T014 建立 packages/ui/src/index.ts
Task: T015 建立 packages/tokens/src/schema.ts
Task: T016 建立 packages/utils/src/index.ts
Task: T017 建立 packages/icons/src/index.ts
```

## Parallel Example: User Story 3

```bash
# 可同時進行的 US3 任務：
Task: T032 建立 tooling/deploy/netlify/portal.toml
Task: T033 建立 tooling/deploy/netlify/storybook.toml
```

---

## Implementation Strategy

### MVP First (US1 Only)

1. 完成 Phase 1 + Phase 2
2. 完成 US1 (Phase 3)
3. 驗證 `pnpm install` 與全 workspace build
4. 通過後再進入 US2/US3

### Incremental Delivery

1. Setup + Foundational -> 建立可擴展底座
2. 交付 US1 -> 驗證 monorepo 能力
3. 交付 US2 -> 驗證 app shell 啟動能力
4. 交付 US3 -> 驗證 CI/CD 與 preview deployment
5. 最後執行 polish 與文件收斂

### Parallel Team Strategy

1. 團隊共同完成 Phase 1/2
2. US1 完成後：
   - 開發者 A: Portal shell（US2）
   - 開發者 B: Storybook shell（US2）
   - 開發者 C: CI/CD 與 deployment wiring（US3，待 US2 可建置後接續）

---

## Notes

- 所有 [P] 任務皆為不同檔案且無未完成依賴
- User Story 階段任務皆含 [USx] 標籤
- 每個任務描述均含明確檔案路徑
- 本文件維持 Phase 0 純基礎建設範圍，不提前引入 Phase 1 功能
