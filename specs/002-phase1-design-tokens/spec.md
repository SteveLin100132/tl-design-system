# 功能規格書：Phase 1 — Design Token 系統

**功能分支**：`002-phase1-design-tokens`

**建立日期**：2026-05-15

**狀態**：草稿

---

## 澄清說明

### 工作階段 2026-05-15

- Q: Token Schema 要採用哪種格式標準？ → A: W3C DTCG / Style Dictionary 格式（使用 `$value`、`$type`、`{token.reference}` 語法；style-dictionary 作為 pipeline 建構核心）
- Q: HTML 來源變數（如 `--o500`、`--t1`、`--bg`）要如何映射至 token 的語意命名？ → A: 雙層命名——原始 token 保留 HTML 縮寫鍵（如 `color.orange.o500`、`color.neutral.n50`）；語意 token 使用完整可讀名稱（如 `color.brand.primary`、`color.text.default`、`color.surface.background`）
- Q: `packages/tokens` 套件的匂出結構與模組格式為何？ → A: 多入口 ESM 加獨立静態檔——JS 主入口 `@tl/tokens`；Tailwind preset 子路徑 `@tl/tokens/tailwind`；CSS 静態檔 `@tl/tokens/variables.css`；JSON 静態檔 `@tl/tokens/tokens.json`
- Q: Token 提取是一次性手動腳本，還是應整合至 CI 並具備冪等性要求？ → A: CI 整合 + 冪等性驗證——提取腳本可在本地手動執行；CI 額外執行一次提取並比對輸出與已提交的 schema 是否 byte-identical，不一致則 CI 失敗
- Q: Token schema 的版本元資料（FR-012）採用何種格式？ → A: Semver 字串（手動管理）——schema 頂層包含 `"$version": "1.0.0"`；版本由開發者在更新 token 時手動遞增；日後可整合 Changesets 自動化

---

## 使用者情境與測試 _(必填)_

### 使用者故事 1 — Token 提取與 Schema 建立（優先級：P1）

身為使用設計系統的工程師，我需要所有設計數值（顏色、字體排版、間距、圓角、陰影、漸層）以結構化、有版本控制的 token 套件形式提供，讓我無需了解底層設計檔案即可直接引用。

**優先原因**：這是 Phase 1 的核心產出。沒有此基礎，其他所有故事均無法實現。

**獨立測試方式**：對 `docs/design/trendlink-design-system.html` 執行 token 提取流程；驗證輸出的 `packages/tokens/src/tokens.json` 包含所有預期的 token 類別，且數值與 HTML 來源完全一致。

**驗收情境**：

1. **前提** `docs/design/trendlink-design-system.html` 存在，**當** token 提取流程執行時，**則** 產出結構化 token 檔案，涵蓋所有 5 個以上 token 類別（顏色、字體排版、間距、圓角、陰影）。
2. **前提** token 檔案存在，**當** 工程師以名稱引用 token（例如 `color.orange.500`），**則** 解析出的數值與 HTML 來源中定義的值完全相符。
3. **前提** HTML 來源有所變更，**當** 提取流程重新執行時，**則** token 檔案更新以反映變更，輸出中不存在任何手動寫死的數值。

---

### 使用者故事 2 — CSS 變數系統（優先級：P2）

身為前端工程師，我需要設計 token 以 CSS 自訂屬性（custom properties）的形式，透過單一樣式表入口提供，讓我在任何 CSS 環境中均可使用 token，無需耦合特定建構工具。

**優先原因**：CSS 變數是最底層的消費介面，是 Tailwind 整合層與任何直接 CSS 使用的共同前提。

**獨立測試方式**：建構 CSS 變數輸出；於匯入該檔案的 HTML 頁面中，以瀏覽器開發者工具或自動化 CSS 快照驗證所有 `:root` 變數均能正確解析。

**驗收情境**：

1. **前提** token 套件已建構，**當** 產生的 CSS 檔案於瀏覽器環境中被引入時，**則** 所有 `:root` CSS 自訂屬性均可用，且解析值與 token schema 一致。
2. **前提** 語意 token 類別存在（例如 `--color-primary`、`--color-background`），**當** 開發者檢視 CSS 時，**則** 語意 token 參照原始 token 的數值（非寫死的 hex），形成雙層架構。
3. **前提** HTML 來源中不存在深色模式 token，**當** CSS 被產生時，**則** 不會憑空新增深色模式覆寫，僅輸出來源中定義的數值。

---

### 使用者故事 3 — Tailwind 整合層（優先級：P3）

身為使用 Tailwind CSS 進行 UI 開發的工程師，我需要設計 token 映射至 Tailwind 主題，使 `bg-primary`、`text-foreground`、`rounded-md` 等 utility class 參照設計系統數值，而非 Tailwind 的內建預設值。

**優先原因**：Tailwind 整合層讓工程師能以 token 驅動的 utility class 消費設計數值，這是 Phase 2 以後所有 UI 元件工作的目標開發體驗。

**獨立測試方式**：將 Tailwind token preset 套用至測試用 Tailwind 設定；執行 `tailwind build`；驗證產出的 CSS utility class 參照設計 token 數值，而非 Tailwind 預設值。

**驗收情境**：

1. **前提** Tailwind token 映射層已套用，**當** 使用 `bg-primary` 等 utility class 時，**則** 解析為 `var(--color-primary)` 或對應的 token 數值，而非 Tailwind 預設。
2. **前提** token schema 更新，**當** Tailwind 設定重新產生時，**則** 所有受影響的 utility class 自動更新，無需人工介入。
3. **前提** 原始碼中存在 Tailwind arbitrary value（例如 `bg-[#123]`），**當** 設計合規守門執行時，**則** 這些用法被標記為違規。

---

### 邊界情境

- 若 HTML 中某個 token 類別的內容為空或格式錯誤，會發生什麼？→ 提取流程必須明確報錯，不得靜默輸出空白或不完整的結果。
- 若 HTML 來源更新後，新的 token 名稱與現有語意映射衝突，會怎樣？→ 流程必須在寫入輸出前偵測並回報命名衝突。
- 若語意 token 參照了提取集合中不存在的原始 token，會怎樣？→ 驗證必須捕捉並拒絕懸空參照（dangling reference）。
- 若 HTML 來源包含重複的變數定義，會怎樣？→ 以最後定義的數值為準（符合 CSS 串接行為），提取流程必須反映此行為並記錄警告。

---

## 需求規格 _(必填)_

### 功能需求

- **FR-001**：Token 提取流程必須（MUST）解析 `docs/design/trendlink-design-system.html` 中所有 CSS 自訂屬性數值，並依 **W3C DTCG / Style Dictionary** 格式（使用 `$value`、`$type` 欄位）產出結構化、有版本控制的 token schema 檔案。相同輸入執行兩次所產生的輸出必須（MUST）byte-identical（冪等性）。
- **FR-002**：Token schema 必須（MUST）將 token 分類為：原始色彩調色盤、語意顏色、字體排版、間距、圓角、陰影、漸層等類別。原始 token 保留 HTML 來源的縮寫鍵（例如 `color.orange.o500`、`color.neutral.n50`、`color.text.t1`）；語意 token 使用完整可讀的語意命名（例如 `color.brand.primary`、`color.text.default`、`color.surface.background`）。
- **FR-003**：系統必須（MUST）區分原始 token（例如 `{ "$value": "#f97316", "$type": "color" }`）與語意 token（例如 `{ "$value": "{color.orange.o500}", "$type": "color" }`），以 Style Dictionary 的 `{token.reference}` 語法表達跨層參照。
- **FR-004**：語意 token 必須（MUST）以 `{token.reference}` 語法參照原始 token，不得使用寫死的數值，形成可解析的雙層架構。
- **FR-005**：CSS 變數產生器必須（MUST）輸出有效的 CSS 檔案，包含涵蓋 schema 中所有 token 的 `:root` 宣告。
- **FR-006**：CSS 變數名稱必須（MUST）遵循一致的 kebab-case 命名慣例，衍生自 token schema 的鍵路徑（例如 `--color-primary`、`--spacing-4`）。
- **FR-007**：Tailwind 整合層必須（MUST）匯出 Tailwind 主題擴充物件，將 token 名稱映射至 CSS 變數參照。
- **FR-008**：`packages/tokens` 套件必須（MUST）提供以下多入口 ESM 匯出結構：
  - `@tl/tokens`（JS 主入口）：匯出已解析的 token 物件（原始與語意兩組）
  - `@tl/tokens/tailwind`（子路徑）：匯出 Tailwind 主題 preset 物件
  - `@tl/tokens/variables.css`（静態檔）：包含所有 `:root` CSS 自訂屬性的產生檔案
  - `@tl/tokens/tokens.json`（静態檔）：完整 token schema JSON（供工具與驗證流程使用）
- **FR-009**：所有 token 數值必須（MUST）且只能來自 `docs/design/trendlink-design-system.html`——不得自行創造、推測，或採用 Tailwind 預設值。
- **FR-010**：Token 套件必須（MUST）能夠建構，並以 pnpm workspace 套件形式被 monorepo 中的其他套件引用。
- **FR-011**：必須（MUST）存在可機器驗證的合規守門，能偵測消費端套件中任何寫死的設計數值（原始 hex、原始 px 值）並回報違規。
- **FR-012**：Token schema 檔案頂層必須（MUST）包含 `"$version"` 欄位，儲存符合 semver 规範的版本字串（例如 `"1.0.0"`），由開發者在更新 token 時手動遞增，以支援未來的差異比對與變更記錄產生。
- **FR-013**：CI 必須（MUST）對已提交的 token schema 執行冪等性驗證：重新執行提取腳本後，比對輸出與已提交的 `tokens.json`、`variables.css` 是否 byte-identical；任何差異必須導致 CI 失敗，提示開發者將提取結果重新提交。

### 核心實體

- **原始 Token（Raw Token）**：保留 HTML 來源縮寫鍵的原子設計值，鍵命名格式為 `{category}.{palette}.{shorthand}`（例如 `color.orange.o500 = #f97316`、`color.text.t1 = #0f172a`）。
- **語意 Token（Semantic Token）**：使用完整可讀語意名稱的具名別名，以 `{token.reference}` 語法解析至原始 token（例如 `color.brand.primary → {color.orange.o500}`、`color.text.default → {color.text.t1}`）。
- **Token Schema**：所有原始 token 與語意 token 的完整版本化目錄，依 W3C DTCG / Style Dictionary 格式序列化為 JSON（每個 token 包含 `$value`、`$type` 欄位；跨層參照使用 `{token.reference}` 語法；頂層包含 `$version` semver 字串）。
- **CSS 變數對應表（CSS Variable Map）**：從 token 鍵路徑到 CSS 自訂屬性名稱的映射（例如 `color.primary → --color-primary`）。
- **Tailwind Preset**：將設計 token 名稱映射至 CSS 變數參照的 Tailwind CSS 設定物件，供主題擴充使用。

---

## 成功標準 _(必填)_

### 可量化結果

- **SC-001**：`docs/design/trendlink-design-system.html` 中定義的所有 token 類別均出現在輸出 schema 中——零個類別缺漏或部分提取。
- **SC-002**：Token 提取與 CSS 產生流程在標準開發機器上於 10 秒內完成。
- **SC-003**：`packages/tokens` 輸出檔案中不存在任何寫死的設計數值（hex 顏色、token 比例外的原始 px 值）——由自動化合規守門強制執行。
- **SC-004**：`packages/tokens` 套件作為 `pnpm build` 的一部分成功安裝與建構，無需額外設定步驟。
- **SC-005**：100% 的語意 token 均能解析至有效的原始 token——schema 中零個懸空參照。
- **SC-006**：Tailwind preset 套用至測試樣式表時，所產出的 utility class CSS 僅參照 token 衍生的數值——以自動化快照或差異比對驗證。
- **SC-007**：Token 命名一致且遵循既定慣例，零個大小寫不一致或語意模糊的名稱。
- **SC-008**：CI 冪等性驗證通過——在任何已提交的 HTML 來源與 schema 狀態下，CI 重新執行提取後的輸出與已提交版本 byte-identical；任何差異導致 CI 失敗。

---

## 假設前提

- 設計來源 `docs/design/trendlink-design-system.html` 是唯一的設計真相來源，在無版本更新的情況下不會於提取執行期間重構。
- 目前的 HTML 來源中未定義深色模式；Phase 1 不會產生深色模式 token 層。若未來 HTML 中新增深色模式規格，將於後續階段重新評估。
- HTML 來源中不包含明確的間距 CSS 自訂屬性宣告；間距 token 從 HTML 內文中可見的文件化比例（`4, 8, 12, 16, 24, 32, 48, 64` px）提取。這些數值視為正式的間距比例。
- Tailwind CSS v3 為目標整合版本（與現有專案設定一致）。Tailwind v4 遷移不在 Phase 1 範疇內。
- Token 套件在 Phase 1 僅供 monorepo 內部消費；發布至 NPM 不在本階段範疇內。
- 動態/轉場 token（例如按鈕的 `transition: all 180ms`）雖未在 HTML 中宣告為 CSS 自訂屬性，仍以 `motion` 類別納入 schema——從元件層級的重複使用模式中提取。
- Z-index token 未在 HTML 來源中明確定義，因此不在 Phase 1 範疇內。若日後出現需求，將以補丁方式新增。
