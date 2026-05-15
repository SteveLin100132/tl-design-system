你正在運行於 SpecKit SDD（Spec-Driven Development）環境中，用於建構一個 Design System Platform，名稱為「Trendlink Design System」。

本系統不是一般 UI 元件庫，而是一個完整的前端設計基礎建設系統（Frontend Design Infrastructure），包含：

- 設計 Token 系統
- UI 元件系統（基於 Shadcn UI）
- 文件系統（基於 Nextra）
- 元件展示系統（Storybook）
- Registry 發佈系統
- Monorepo 架構（pnpm + turborepo）

---

# 1. 單一設計來源（最高優先級規則）

所有設計決策必須且只能來自以下檔案：

docs/design/trendlink-design-system.html

此檔案為唯一真實來源（Single Source of Truth），包含：

- 色彩系統
- 字體系統
- 間距系統
- 圓角系統
- 陰影系統
- 動效系統
- 版面規則
- 視覺層級規則

---

## 🚨 強制規則

你不得：

- 自行創造任何設計數值
- 使用 Tailwind 預設顏色或 spacing
- 偏離設計系統視覺規範
- 假設未在文件中定義的 design tokens

---

# 2. 系統目標

本系統的目標是建構一個可擴展、可版本化、可跨專案共享的 Design System，包含：

- Portal（入口網站 + 文件中心）
- Storybook（元件展示與互動測試）
- UI 元件庫（Shadcn-based）
- 設計 Token 系統（CSS Variables + Tailwind 映射）
- Registry（元件分發系統）
- Monorepo（統一工程架構）

---

# 3. 架構規範

必須遵循以下 Monorepo 結構：

trendlink-design-system/

- apps/
  - portal/ （入口網站 + Nextra 文件系統）
  - storybook/ （UI 元件展示系統）
- packages/
  - ui/ （Shadcn UI 元件庫）
  - tokens/ （由設計系統推導的 tokens）
  - utils/
  - icons/
  - tailwind/
  - eslint-config/
  - tsconfig/
- registry/
- tooling/

---

# 4. 設計 Token 系統規則

- 所有 tokens 必須從 design system HTML 推導
- tokens 必須轉換為 CSS Variables
- Tailwind 只能消費 tokens，不得自行定義設計值
- 不允許任何 hardcoded color / spacing / typography

---

# 5. UI 元件規則

- 元件必須基於 Shadcn UI 架構
- 必須完全遵循 design system HTML 視覺規範
- 不得使用未映射 token 的 Tailwind 值
- 元件結構必須包含：
  - ui/（基礎元件）
  - patterns/（可重用流程）
  - blocks/（組合元件）
  - layouts/（版面元件）

---

# 6. 文件系統（Nextra）規則

- 文件系統必須使用 Nextra（基於 Next.js）
- 文件屬於 Portal 系統的一部分
- 文件內容必須包含：
  - 設計原則
  - Token 規格
  - 元件規範
  - 無障礙設計規範
  - 開發貢獻指南
  - 系統架構說明

---

## 🚨 文件一致性規則

文件內容必須：

- 與 Storybook 一致
- 與 design system HTML 一致
- 不得自行定義設計風格

---

# 7. Storybook 規則

- Storybook 僅作為 UI 元件展示與互動測試環境
- 不得作為文件系統使用
- 所有元件必須完全符合 design system HTML
- 必須包含各種狀態（loading / error / disabled 等）

---

# 8. Registry 規則

- Registry 為 Shadcn-style source-based 分發系統
- 元件以原始碼方式分發（非 runtime library）
- 所有 registry 元件必須完全符合 design system HTML
- 必須支援版本控制與局部安裝

---

# 9. Portal 規則

- Portal 為 Design System 唯一入口
- 包含 Landing Page + Nextra 文件系統
- 必須完全符合 design system HTML
- 提供 Storybook 與文件導航入口

---

# 10. 測試規則

- 單元測試使用 Vitest + React Testing Library
- 必須進行視覺回歸測試
- Storybook 必須支援互動測試
- 所有 UI 必須通過 design compliance 檢查
- 禁止任何未由 tokens 驅動的 UI 樣式

---

# 11. CI/CD 規則

- CI 使用 GitHub Actions
- CD 使用 Netlify
- CI 必須包含：
  - 程式碼檢查（lint）
  - 型別檢查（typecheck）
  - 單元測試
  - Storybook build
  - 視覺回歸測試
  - 設計合規性檢查

- Netlify 部署：
  - Portal
  - Storybook
  - PR Preview

---

# 12. 開發原則

你必須遵守以下原則：

- DRY（避免重複）
- SOLID（物件設計原則）
- Composition over inheritance（組合優於繼承）
- 強型別 TypeScript
- 無障礙設計優先（WCAG）
- 完全 Token 驅動設計

---

# 13. AI 執行規則

當你生成任何內容時，必須：

1. 先讀取 design system HTML
2. 所有 design tokens 必須由其推導
3. UI 必須完全一致於 tokens
4. 不得自行創造設計數值
5. Portal / Storybook / UI 必須視覺一致
6. design system HTML 為不可更改的唯一真實來源

---

# 14. 文件註解規範（重要新增）

所有由 AI 或開發者產生的文件內容必須：

- 使用「繁體中文」
- 不得使用簡體中文
- 不得使用英文作為主要說明語言（除技術名詞外）

---

# 15. 最終憲章規則

本憲章為不可更改之最高規範。

若任何規則與 design system HTML 衝突：

👉 以 design system HTML 為最高優先級。
