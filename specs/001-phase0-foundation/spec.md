# 功能規格：Phase 0 Foundation 基礎建設

**功能分支**: `[001-before-specify-hook]`

**建立日期**: 2026-05-15

**狀態**: Draft

**輸入**: 使用者需求：「在 SpecKit SDD 環境中，為 Trendlink Design System 建立 Phase 0 的可持續工程基礎，不進行任何 design system implementation。」

## Clarifications

### Session 2026-05-15

- Q: Phase 0 邊界違規應由何種機制強制阻擋？ → A: 以 CI 自動檢查規則（路徑/關鍵字/輸出型態）阻擋違規內容。
- Q: Phase 0 的 Netlify 部署策略為何？ → A: portal 與 storybook 僅啟用 Preview 部署，不啟用正式環境部署。
- Q: Phase 0 的執行環境版本策略為何？ → A: 鎖定 Node 與 pnpm 主版本，允許修訂版浮動。
- Q: Phase 0 的 turborepo 快取策略為何？ → A: 採本地快取 + CI 快取，不使用外部遠端快取服務。

## 使用者情境與測試 _(必要)_

### 使用者故事 1 - 建立可運行的 Monorepo 基線 (優先級: P1)

身為平台工程師，我需要一個可運行的 monorepo 基線，讓團隊在功能開發前可以穩定地安裝、連結、建置與執行所有 Phase 0 工作區。

**優先級原因**: 這是後續所有階段的前置能力。若沒有穩定的 monorepo 基線，任何下游系統都無法可預期地開發。

**可獨立測試方式**: 透過全倉庫安裝與建置流程即可完整驗證，確認所有必要工作區均可成功參與且不含功能邏輯。

**驗收情境**:

1. **Given** 倉庫為乾淨簽出狀態，**When** 開發者安裝相依並執行標準建置流程，**Then** 所有宣告的 apps 與 packages 皆可成功完成。
2. **Given** 多個內部 package 具備 workspace 相依關係，**When** 執行建置任務，**Then** 可觀察並驗證相依連結、獨立建置、共享快取與平行執行皆正常。

---

### 使用者故事 2 - 初始化空白應用殼層 (優先級: P2)

身為產品與開發體驗團隊成員，我需要空白的 portal 與 Storybook 殼層，讓後續 UI 與文件工作有穩定承載面，同時在 Phase 0 不引入任何元件實作。

**優先級原因**: 這是部署與驗證所需輸出，但其價值建立在故事 1 先完成的前提上。

**可獨立測試方式**: 啟動 portal 與 Storybook，確認僅存在 placeholder 殼層內容與路由。

**驗收情境**:

1. **Given** 已初始化的 portal 應用，**When** 使用者開啟根路由與 docs 路由，**Then** 僅顯示 skeleton 殼層頁面與基礎 layout，且不含文件內容。
2. **Given** 已初始化的 Storybook 應用，**When** 啟動或建置該應用，**Then** 僅提供空白元件索引且無真實 UI 元件。

---

### 使用者故事 3 - 建立基礎品質關卡與部署占位設定 (優先級: P3)

身為發佈工程師，我需要基礎 CI 檢查與部署占位設定，確保在進入 Phase 1 前可自動驗證倉庫健康度。

**優先級原因**: 持續驗證與部署腳手架可降低整合風險，但需先完成 monorepo 與 app/package 初始化。

**可獨立測試方式**: 執行 CI 工作流程，確認必要檢查在空白基礎輸出上可通過，且 portal 與 Storybook 的部署占位設定存在。

**驗收情境**:

1. **Given** 一個屬於 Phase 0 範圍的倉庫變更，**When** CI pipeline 執行，**Then** lint、typecheck、全量 build 與 Storybook build 檢查皆會執行並通過。
2. **Given** portal 與 Storybook 的部署設定已建立，**When** 觸發部署，**Then** 可部署空白基線產物且不需具備正式產品功能。
3. **Given** 進行 Phase 0 分支驗證，**When** 檢視限制性檢查，**Then** 不會在本階段強制執行 design validation、token validation 與 visual regression。

---

### 邊界情境

- 當某個 workspace package 僅含占位內容且無執行邏輯時，系統如何處理？
- 當 package 單獨建置可成功，但在全 workspace 編排建置時失敗，系統如何表現？
- 當 CI 收到引入未使用相依套件或弱化嚴格型別規則的變更時，會如何處理？
- 當貢獻者誤加入 UI 元件、token 值或 design system 邏輯時，需由 CI 自動檢查規則直接判定失敗並阻擋合併。

## 需求 _(必要)_

### 功能需求

- **FR-001**: 系統 MUST 提供包含 `apps`、`packages`、`registry`、`tooling` 的 monorepo 結構，並建立 Phase 0 所需的 app 與 package 占位。
- **FR-002**: 系統 MUST 以 pnpm workspace 與 turborepo 任務編排作為倉庫基線運作模型。
- **FR-003**: 系統 MUST 支援內部 apps 與 packages 間的 workspace dependency linking。
- **FR-004**: 系統 MUST 支援 shared build cache、parallel task execution 與 isolated package builds。
- **FR-005**: 系統 MUST 提供 portal 應用殼層，包含 App Router 就緒結構、landing skeleton 頁、docs 路由殼層與基礎 layout。
- **FR-006**: 系統 MUST 提供 Storybook 基線應用，包含空白 component index，且不得有真實 UI 元件實作。
- **FR-007**: 系統 MUST 提供 `ui`、`tokens`、`utils`、`icons`、`tailwind`、`eslint-config`、`tsconfig` 的占位 package，且各自可建置、可匯入。
- **FR-008**: `ui` package MUST 僅提供 export structure，且在 Phase 0 MUST NOT 包含任何元件實作。
- **FR-009**: `tokens` package MUST 僅包含 schema placeholder structure，且在 Phase 0 MUST NOT 定義任何 design token 值。
- **FR-010**: 共享設定輸出 MUST 包含可被所有 workspace 重複使用的 TypeScript、ESLint、Tailwind、Prettier 基線設定。
- **FR-011**: TypeScript 基線 MUST 啟用 strict mode，並禁止 implicit any。
- **FR-012**: 品質基線 MUST 要求 lint 合規、格式化合規，並避免未使用相依套件。
- **FR-013**: CI/CD 基線 MUST 包含 lint、typecheck、全 workspace build、Storybook build 檢查。
- **FR-014**: CI/CD 基線 MUST NOT 在 Phase 0 強制執行 design validation、token validation、visual regression。
- **FR-015**: 部署基線 MUST 包含 portal 與 Storybook 的部署目標，且在 Phase 0 僅啟用 Preview 部署以發佈空白基線產物，不啟用正式環境部署。
- **FR-016**: 架構治理基線 MUST 透過 CI 自動檢查規則（至少涵蓋路徑、關鍵字、輸出型態）阻擋在 Phase 0 輸出中引入任何 UI 邏輯或 design system 邏輯。
- **FR-017**: 倉庫 MUST 保留未來整合就緒性：tailwind 設定需具 token-ready 結構，`ui` package 需具 component-ready 結構，同時維持 implementation-free。
- **FR-018**: 階段關卡 MUST 要求先完成 Phase 0 成功條件，方可進入 token extraction、UI component、documentation system、registry implementation 階段。
- **FR-019**: 倉庫 MUST 鎖定 Node 與 pnpm 主版本（允許修訂版浮動），並於本地與 CI 執行環境一致套用。
- **FR-020**: 倉庫 MUST 採用 turborepo 本地快取與 CI 快取機制，且在 Phase 0 MUST NOT 依賴外部遠端快取服務。

### 關鍵實體 _(如功能涉及資料請保留)_

- **Workspace Unit**: 倉庫中的受管理單元（app、package、registry、tooling），具有明確目的、相依連結與生命週期檢查。
- **Foundation Package**: 可建置、可匯入的占位 package，用於提供結構就緒性且不含商業邏輯。
- **Application Shell**: 可啟動的應用表層，僅提供路由與版型骨架及占位內容。
- **Pipeline Check Suite**: 定義 Phase 0 合併就緒性的必要品質與建置檢查集合。
- **Deployment Target**: portal 或 Storybook 的基線部署目的地，可接受空白建置產物。
- **Architecture Guardrail**: 用於阻擋 design system implementation 在後續階段前提前落地的治理規則。

## 成功標準 _(必要)_

### 可衡量結果

- **SC-001**: 在乾淨環境中，倉庫安裝流程於首次嘗試成功率至少達 95%。
- **SC-002**: 所有已宣告的 Phase 0 apps 與 packages 在單次全 workspace 建置檢查中達成 100% 成功。
- **SC-003**: 在標準開發環境中，portal 與 Storybook 自啟動命令執行起 5 分鐘內皆可達到可存取的基線殼層狀態。
- **SC-004**: Phase 0 範圍內 100% 的 pull requests 在合併前通過 lint、typecheck、全 workspace build 與 Storybook build 檢查。
- **SC-005**: Phase 0 合併中，禁止輸出（UI 元件實作、design token 值、文件內容撰寫、registry 功能邏輯）的確認違規數為 0。
- **SC-006**: portal 與 Storybook 兩個部署目標在 Preview 環境驗證中皆可成功發佈空白基線建置，且正式環境部署觸發次數為 0。

## 假設

- 貢獻者與 CI 皆使用已鎖定的 Node 與 pnpm 主版本，修訂版可在相容範圍內浮動。
- 倉庫可使用 GitHub 託管自動化服務執行基線 CI 檢查。
- turborepo 快取於 Phase 0 僅使用本地與 CI 快取能力，不引入外部遠端快取服務。
- Netlify 環境可用於 portal 與 Storybook 的部署占位接線。
- 占位 package 輸出刻意維持最小化，僅用於驗證可建置與可匯入就緒性。
- 設計指引文件在 Phase 0 僅作為約束參考，不在此階段落地實作。
- Phase 0 範圍僅限工程基礎建設；所有面向使用者的 design system 行為皆延後至後續階段。
