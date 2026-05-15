# 任務清單：Phase 1 - Design Token 系統

**輸入來源**：`/specs/002-phase1-design-tokens/` 設計文件

**前置文件**：plan.md（必填）、spec.md（必填）、research.md、data-model.md、contracts/phase1-design-tokens-contracts.md、quickstart.md

**測試策略**：依規格納入必要測試（機器可驗證合規、冪等性、各故事獨立驗證）

**組織方式**：依使用者故事分組，確保每個故事可獨立實作與驗證。

## 格式：`[ID] [P?] [Story] 描述`

- **[P]**：可平行執行（不同檔案、無未完成依賴）
- **[Story]**：僅使用者故事階段需標記（US1、US2、US3）
- 所有任務描述必須包含精確檔案路徑

## Phase 1：Setup（共用基礎）

**目的**：初始化並串接 `@tl/tokens` 套件至 monorepo 工具鏈。

- [ ] T001 在 `packages/tokens/package.json` 建立 `@tl/tokens` 套件骨架與 scripts
- [ ] T002 在 `pnpm-workspace.yaml` 新增 `@tl/tokens` workspace 設定
- [ ] T003 [P] 在 `packages/tokens/tsconfig.json` 新增 tokens 套件 TypeScript 編譯設定
- [ ] T004 [P] 在 `packages/tokens/README.md` 建立套件使用說明基礎內容
- [ ] T005 在 `turbo.json` 設定 tokens 建構輸出與依賴關係圖

---

## Phase 2：Foundational（阻塞性前置）

**目的**：建立所有故事共用且必須先完成的提取與建構基礎設施。

**關鍵要求**：此階段未完成前，不可開始任何使用者故事任務。

- [ ] T006 在 `packages/tokens/package.json` 安裝提取與建構所需相依套件
- [ ] T007 在 `packages/tokens/scripts/extract.ts` 實作由 HTML 提取 CSS 變數流程
- [ ] T008 [P] 在 `packages/tokens/src/lib/token-key-map.ts` 實作變數名稱到 token key 的映射工具
- [ ] T009 [P] 在 `packages/tokens/src/lib/type-inference.ts` 實作 token `$type` 推斷工具
- [ ] T010 在 `packages/tokens/src/lib/write-dtcg.ts` 實作可重現的 DTCG JSON 輸出器
- [ ] T011 在 `packages/tokens/style-dictionary.config.js` 建立 Style Dictionary v4 多平台設定
- [ ] T012 [P] 在 `packages/tokens/tests/fixtures/design-system-sample.html` 建立提取測試 fixture
- [ ] T013 在 `packages/tokens/tests/extract.test.ts` 新增提取與型別推斷單元測試
- [ ] T014 在 `packages/tokens/tests/build.test.ts` 新增 style-dictionary 建構 smoke test
- [ ] T015 在 `packages/tokens/src/index.ts` 新增 tokens 套件內部 helper 匯出入口

**檢查點**：提取與建構基礎設施已完成且驗證通過。

---

## Phase 3：User Story 1 - Token 提取與 Schema 建立（Priority: P1）

**目標**：由 `docs/design/trendlink-design-system.html` 產出完整且可重現的 DTCG raw/semantic schema，並保證引用有效。

**獨立測試**：在 `@tl/tokens` 執行 extract/build/validate，確認 `packages/tokens/src/raw/*.json`、`packages/tokens/src/semantic/*.json` 與 `packages/tokens/dist/tokens.json` 完整、無懸空引用且位元組穩定。

### User Story 1 測試任務

- [ ] T016 [P] [US1] 在 `packages/tokens/tests/validate-refs.test.ts` 新增語意引用驗證測試
- [ ] T017 [P] [US1] 在 `packages/tokens/tests/schema-version.test.ts` 新增 schema 版本與結構驗證測試
- [ ] T018 [P] [US1] 在 `packages/tokens/tests/extract-idempotency.test.ts` 新增提取冪等性測試

### User Story 1 實作任務

- [ ] T019 [P] [US1] 在 `packages/tokens/src/raw/color.json` 定義 raw 色彩 token 群組
- [ ] T020 [P] [US1] 在 `packages/tokens/src/raw/text.json` 定義 raw 文字、表面與狀態色 token 群組
- [ ] T021 [P] [US1] 在 `packages/tokens/src/raw/dimension.json` 定義 raw 尺寸與 spacing token 群組
- [ ] T022 [P] [US1] 在 `packages/tokens/src/raw/typography.json` 定義 raw 排版 token 群組
- [ ] T023 [P] [US1] 在 `packages/tokens/src/raw/gradient.json` 定義 raw 漸層 token 群組
- [ ] T024 [P] [US1] 在 `packages/tokens/src/raw/shadow.json` 定義 raw 陰影 token 群組
- [ ] T025 [P] [US1] 在 `packages/tokens/src/raw/motion.json` 定義 raw 動態 token 群組
- [ ] T026 [P] [US1] 在 `packages/tokens/src/semantic/color.json` 定義語意色彩 alias token
- [ ] T027 [P] [US1] 在 `packages/tokens/src/semantic/status.json` 定義語意狀態 alias token
- [ ] T028 [US1] 在 `packages/tokens/scripts/validate-refs.ts` 實作語意引用檢查腳本
- [ ] T029 [US1] 在 `packages/tokens/scripts/validate-schema.ts` 實作含 `$version` semver 檢查的 schema 合約驗證器
- [ ] T030 [US1] 在 `packages/tokens/scripts/build-schema.ts` 新增根層 `$version` 與合併 schema 產生步驟
- [ ] T031 [US1] 在 `packages/tokens/package.json` 串接 `extract`、`build`、`validate`、`test` 指令

**檢查點**：User Story 1 可獨立運作並產出有效 DTCG token schema。

---

## Phase 4：User Story 2 - CSS 變數系統（Priority: P2）

**目標**：由 schema 產出完整、可重現的 `:root` CSS custom properties。

**獨立測試**：建構 CSS 輸出並確認每個 schema token 都出現在 `packages/tokens/dist/variables.css`，且重複建構位元組完全一致。

### User Story 2 測試任務

- [ ] T032 [P] [US2] 在 `packages/tokens/tests/css-coverage.test.ts` 新增 CSS 變數覆蓋率測試
- [ ] T033 [P] [US2] 在 `packages/tokens/tests/css-idempotency.test.ts` 新增 CSS 重複建構冪等性測試

### User Story 2 實作任務

- [ ] T034 [US2] 在 `packages/tokens/style-dictionary.config.js` 設定 CSS 平台輸出與命名轉換
- [ ] T035 [US2] 在 `packages/tokens/dist/variables.css` 產生並提交 CSS 變數產物
- [ ] T036 [US2] 在 `apps/portal/app/globals.css` 新增 portal 殼層 CSS 匯入範例
- [ ] T037 [US2] 在 `specs/002-phase1-design-tokens/contracts/phase1-design-tokens-contracts.md` 補充 CSS 變數合約說明

**檢查點**：User Story 2 可獨立運作，且 CSS 變數可消費並具決定性輸出。

---

## Phase 5：User Story 3 - Tailwind 整合層（Priority: P3）

**目標**：提供映射至 token 驅動 CSS 變數的 Tailwind preset，讓 utilities 使用設計系統數值。

**獨立測試**：將 `@tl/tokens/tailwind` 載入測試用 Tailwind config，確認生成 utilities 引用 token 衍生值，而非 Tailwind 預設。

### User Story 3 測試任務

- [ ] T038 [P] [US3] 在 `packages/tokens/tests/tailwind-preset.test.ts` 新增 Tailwind preset 形狀與匯出測試
- [ ] T039 [P] [US3] 在 `packages/tokens/tests/tailwind-utilities.test.ts` 新增 Tailwind utility 生成快照測試

### User Story 3 實作任務

- [ ] T040 [US3] 在 `packages/tokens/src/formats/theme-colors.cjs` 實作 Tailwind 色彩映射 formatter
- [ ] T041 [US3] 在 `packages/tokens/src/formats/preset.cjs` 實作 Tailwind preset formatter
- [ ] T042 [US3] 在 `packages/tokens/style-dictionary.config.js` 註冊 Tailwind 自訂格式與平台輸出
- [ ] T043 [US3] 在 `packages/tokens/dist/tailwind/preset.js` 產生並提交 Tailwind preset 產物
- [ ] T044 [US3] 在 `packages/tokens/package.json` 匯出 tailwind 子路徑合約

**檢查點**：User Story 3 可獨立運作，並完成 token 驅動的 Tailwind 整合。

---

## Phase 6：Polish（跨故事收斂）

**目的**：補齊 CI 守門、跨套件整合與流程文件。

- [ ] T045 在 `.github/workflows/tokens-ci.yml` 新增 extract/build/diff 冪等性 CI workflow
- [ ] T046 [P] 在 `tests/unit/package-boundary.test.ts` 新增 `@tl/tokens` workspace 邊界與合規守門更新
- [ ] T047 [P] 在 `tooling/ci/design-compliance.mjs` 新增硬編碼設計值偵測規則更新
- [ ] T048 在 `packages/tokens/dist/tokens.js` 提交標準 JS 輸出產物
- [ ] T049 在 `packages/tokens/dist/tokens.json` 提交標準 DTCG JSON 輸出產物
- [ ] T050 在 `specs/002-phase1-design-tokens/quickstart.md` 驗證並更新 quickstart 指令流程範例

---

## 依賴與執行順序

### 階段依賴

- **Phase 1（Setup）**：無依賴，可立即開始
- **Phase 2（Foundational）**：依賴 Phase 1，且阻塞所有使用者故事
- **Phase 3（US1）**：依賴 Phase 2 完成
- **Phase 4（US2）**：依賴 US1 schema 輸出與 foundational 建構基礎
- **Phase 5（US3）**：依賴 US1 schema 輸出，並需與 US2 CSS 變數合約一致
- **Phase 6（Polish）**：依賴目標使用者故事完成

### 使用者故事依賴

- **US1（P1）**：Foundational 後即可開始，不依賴其他故事
- **US2（P2）**：US1 後開始（需 schema 與 dist baseline）
- **US3（P3）**：US1 後開始，並需對齊 US2 CSS 輸出慣例

### 各故事內部順序

- 盡量先寫測試再進入實作
- 先定義 raw/semantic token，再實作 validator
- validator 完成後再串接 CI/冪等性守門
- 每個故事需先通過自身檢查點，再進入下一優先級

## 可平行機會

- **Setup**：T003、T004 可平行
- **Foundational**：T008、T009、T012 可在 T007 後平行
- **US1**：T019-T027 可依檔案所有權平行
- **US2**：T032、T033 可平行撰寫
- **US3**：T038、T039 可平行撰寫
- **Polish**：T046、T047 可平行

## 平行執行範例：User Story 1

```bash
# raw/semantic 建模任務可平行執行
T019 packages/tokens/src/raw/color.json
T020 packages/tokens/src/raw/text.json
T021 packages/tokens/src/raw/dimension.json
T022 packages/tokens/src/raw/typography.json
T023 packages/tokens/src/raw/gradient.json
T024 packages/tokens/src/raw/shadow.json
T025 packages/tokens/src/raw/motion.json
T026 packages/tokens/src/semantic/color.json
T027 packages/tokens/src/semantic/status.json
```

## 平行執行範例：User Story 3

```bash
# Tailwind 驗證任務可平行執行
T038 packages/tokens/tests/tailwind-preset.test.ts
T039 packages/tokens/tests/tailwind-utilities.test.ts
```

## 實作策略

### MVP 優先（僅 User Story 1）

1. 完成 Phase 1 與 Phase 2
2. 完成 Phase 3（US1）
3. 驗證 extract/build/validate 流程與 schema 完整性
4. US1 檢查點通過後再進行示範或合併

### 漸進交付

1. 先交付 US1：提取 + DTCG schema + validators
2. 再交付 US2：CSS 變數消費介面
3. 再交付 US3：Tailwind preset 整合
4. 最後收斂 CI/冪等性/合規守門

### 團隊平行策略

1. 全員先完成 Setup + Foundational
2. 其後依故事分工：
   - 工程師 A：US1 schema/建模/validators
   - 工程師 B：US2 CSS 輸出/覆蓋率驗證
   - 工程師 C：US3 Tailwind 映射/preset
3. 最後共同完成 Phase 6 的 CI 與合規強化

## 備註

- `[P]` 任務代表在依賴滿足後可安全平行執行
- `[USn]` 標記提供任務到使用者故事的可追蹤性
- 路徑與輸出均以 `packages/tokens` 為主要實作位置
- 所有產物需保持決定性輸出，以滿足 FR-001 與 FR-013 的冪等性要求
