<!--
CONSTITUTION SYNC IMPACT REPORT
================================
Version: 0.1.0 → 1.0.0 (MAJOR: Initial complete governance framework for Design System)
Principles Added: 15 core governance principles + 6 domain-specific rules
Sections Added: Design System Infrastructure, Token System Rules, UI Component Rules, etc.
Modified Files (Pending Manual Review):
  - .specify/templates/plan-template.md (add design compliance checks)
  - .specify/templates/spec-template.md (add token/design-driven requirements)
  - .specify/templates/tasks-template.md (add design validation task types)
  - README.md / docs/ (update with new governance framework)
-->

# Trendlink Design System 憲章

本憲章規範 Trendlink Design System Platform 的所有開發、設計、架構與治理原則。

## 核心原則

### I. 單一設計來源（最高優先級）

**規則**：

- 所有設計決策必須且只能來自 `docs/design/trendlink-design-system.html`
- 此檔案為唯一真實來源（Single Source of Truth）
- 不得自行創造任何設計數值、顏色、spacing 或其他視覺規範
- 任何規則與設計系統 HTML 衝突時，設計系統 HTML 為最高優先級

**依據**：
確保整個系統的視覺與交互一致性，避免設計漂移與維護碎片化。

### II. 設計驅動的工程架構

**規則**：

- Monorepo 架構必須遵循既定結構：`apps/` (portal, storybook) → `packages/` (ui, tokens, utils, icons, tailwind, eslint-config, tsconfig) → `registry/` → `tooling/`
- Portal（入口網站 + Nextra 文件系統）為唯一入口
- Storybook 作為 UI 元件展示與互動測試環境（非文件系統）
- 設計 Token 系統必須從 design system HTML 推導，轉換為 CSS Variables
- Tailwind 只能消費 tokens，不得自行定義設計值

**依據**：
精確的架構與 Token 映射確保可擴展性、跨專案共享、以及版本化管理。

### III. 元件合規性（非協商規則）

**規則**：

- 所有 UI 元件必須基於 Shadcn UI 架構
- 必須完全遵循 design system HTML 視覺規範
- 元件不得使用未映射 token 的 Tailwind 值
- 元件結構必須包含：`ui/` (基礎)、`patterns/` (可重用流程)、`blocks/` (組合)、`layouts/` (版面)
- Registry 元件以原始碼方式分發，所有 registry 元件必須完全符合 design system HTML

**依據**：
確保設計系統的完整性與可信度，禁止設計偏離。

### IV. Token 系統規範

**規則**：

- 所有 tokens 必須從 design system HTML 推導
- tokens 轉換類型：色彩 (`--color-*`) → CSS Variables + Tailwind → 元件消費
- spacing, typography, radius, shadow, gradient 均須映射
- 禁止任何 hardcoded color / spacing / typography
- Token 版本必須與設計系統版本同步

**依據**：
Token 作為設計與工程的橋樑，確保視覺一致且便於維護。

### V. 文件系統一致性

**規則**：

- 文件系統必須使用 Nextra（基於 Next.js）
- 文件內容必須包含：設計原則、Token 規格、元件規範、無障礙設計 (WCAG)、開發貢獻指南、系統架構說明
- 文件內容必須與 Storybook、Portal、design system HTML 一致
- 文件內容必須使用繁體中文（不得使用簡體中文或英文作為主要說明語言，技術名詞除外）

**依據**：
統一的文件保證開發者、設計師、產品團隊有共同認知。

### VI. 測試完整性（非協商規則）

**規則**：

- 單元測試使用 Vitest + React Testing Library
- 必須進行視覺回歸測試
- Storybook 必須支援互動測試
- 所有 UI 必須通過 design compliance 檢查
- 禁止任何未由 tokens 驅動的 UI 樣式

**測試覆蓋範圍**：

- 新元件：單元測試 + 視覺測試 + 互動測試
- 元件修改：回歸測試 + design compliance 檢查
- Token 變更：整個系統 design compliance 檢查

**依據**：
防止無意的設計漂移，確保品質門檻。

### VII. CI/CD 設計合規性

**規則**：

- CI 使用 GitHub Actions，必須包含：
  - 程式碼檢查 (eslint)
  - 型別檢查 (tsc)
  - 單元測試 (vitest)
  - Storybook build
  - 視覺回歸測試
  - 設計合規性檢查（tokens 映射、顏色有效性、spacing 合規等）
- CD 使用 Netlify，部署：Portal、Storybook、PR Preview
- 任何 design compliance 失敗必須阻止 merge

**依據**：
自動化品質門檻確保每次提交都符合設計標準。

### VIII. 可擴展與版本化

**規則**：

- 設計系統版本遵循語義版本 (SEMVER)：MAJOR.MINOR.PATCH
  - MAJOR：設計原則變更、Token 重組、架構調整
  - MINOR：新元件、新 Token、新功能
  - PATCH：Bug 修正、文件更新、小優化
- Registry 必須支援版本控制與局部安裝
- 重大版本變更必須提供遷移指南

**依據**：
清晰的版本策略便於跨專案升級與依賴管理。

### IX. 無障礙設計優先 (A11y)

**規則**：

- 所有元件必須符合 WCAG 2.1 AA 標準
- 元件必須支援鍵盤導航、螢幕閱讀器、色彩對比
- 文件必須包含無障礙設計規範
- 視覺回歸測試必須檢查可訪問性樹

**依據**：
確保設計系統可被所有使用者使用，符合現代 web 標準。

### X. 開發紀律

**規則**：

- 遵循 SOLID 原則與 DRY（避免重複）
- Composition over Inheritance（組合優於繼承）
- 強型別 TypeScript，禁止 `any` 型別
- 所有公開 API 必須有完整的 TypeScript 型別定義
- 程式碼必須通過 eslint，無 warning

**依據**：
高品質的程式碼基礎保證長期可維護性。

### XI. 語言規範

**規則**：

- 所有由 AI 或開發者產生的文件內容必須使用繁體中文
- 不得使用簡體中文
- 不得使用英文作為主要說明語言（技術名詞與代碼註解除外）

**依據**：
統一的文件語言確保團隊溝通無障礙。

### XII. 設計系統作為基礎建設

**規則**：

- 設計系統不是元件庫，而是完整的前端設計基礎建設 (Frontend Design Infrastructure)
- 包含：設計 Token、UI 元件、文件、Storybook、Registry、Monorepo 架構
- 所有依賴系統的專案必須遵循系統規範，禁止本地化設計決策
- 設計系統變更必須與消費專案同步

**依據**：
確保系統級的一致性與可信度，支援企業級應用。

### XIII. 文件與程式碼同步

**規則**：

- Portal 文件與實際元件實現必須完全同步
- Storybook stories 與元件必須同步更新
- 任何 design token 變更必須同時更新文件
- 每次發佈必須驗證文件的完整性

**依據**：
過期文件導致混淆與開發錯誤，同步保證信任度。

### XIV. 安全性與效能

**規則**：

- Portal 與 Storybook 部署必須使用 HTTPS
- 第三方依賴必須定期安全掃描 (GitHub Security)
- 元件必須通過效能檢查 (Lighthouse)
- CSS 必須最小化，避免冗餘 Token 定義

**依據**：
保護使用者與系統安全，確保最佳使用者體驗。

### XV. 卓越工程實踐

**規則**：

- 程式碼審查 (Code Review) 必須驗證：design compliance、測試覆蓋、型別安全、文件完整性
- 任何 Token 變更必須由設計與工程共同審核
- Pull Request 必須包含變更說明與測試證據
- 廢棄功能必須通過遷移期與向下相容性檢查

**依據**：
嚴謹的審查流程確保系統品質持續提升。

## 技術棧規範

本設計系統的技術棧為不可變規範：

- **Monorepo**: pnpm + turborepo
- **UI 框架**: React 18+
- **UI 元件庫**: Shadcn UI
- **設計 Token**: CSS Variables + Tailwind 映射
- **文件系統**: Nextra (Next.js based)
- **元件展示**: Storybook 8+
- **樣式引擎**: Tailwind CSS (token-driven only)
- **型別系統**: TypeScript 5+
- **測試框架**: Vitest + React Testing Library
- **視覺回歸**: Playwright + Percy / Chromatic
- **程式碼品質**: ESLint + Prettier
- **CI/CD**: GitHub Actions (CI) + Netlify (CD)
- **包管理**: pnpm (workspace + registry)

## 治理規則

### 最高原則

本憲章為不可更改之最高規範。設計系統 HTML（`docs/design/trendlink-design-system.html`）為所有設計決策的唯一仲裁者。

### 憲章修訂

- **修訂流程**：修訂提案 → 利益相關者審核 → 版本決定 → 文件更新 → 依賴專案遷移指南
- **版本決定**：遵循語義版本，明確說明變更理由與影響範圍
- **向下相容性**：MAJOR 版本變更必須提供至少一個過渡版本與遷移指南

### 合規性檢查

- 所有 PR 必須通過 design compliance 檢查（自動化 + 人工審查）
- Token 變更必須在 design system HTML 中有明確記載
- 任何視覺變更必須在設計團隊同意後進行
- 月度合規性報告：統計設計偏離、測試覆蓋、版本採用情況

### 文件與指南

- 運行時開發指南：詳見 `.github/copilot-instructions.md`（AI 執行規則）與 `README.md`（開發快速開始）
- 貢獻指南：詳見 Portal 文件系統
- 設計規範：詳見 `docs/design/trendlink-design-system.html`

---

**Version**: 1.0.0 | **Ratified**: 2026-05-15 | **Last Amended**: 2026-05-15
