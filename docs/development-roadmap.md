# 🚀 Trendlink Design System Roadmap（SDD 版本）

---

# 🧭 Phase 0：專案基礎建設（Foundation）

## 🎯 目標

建立可運行的 Monorepo 與 CI/CD 骨架，確保後續所有系統可以穩定擴展。

---

## 📦 Features

### 0.1 Monorepo 初始化

- pnpm workspace
- turborepo setup
- 基本 folder structure
- shared tsconfig / eslint / prettier

---

### 0.2 基礎 CI/CD

- GitHub Actions pipeline
- lint + typecheck + test workflow
- Netlify project 初始化

---

### 0.3 基礎 Build System

- Vite / Next.js baseline config
- Storybook baseline config（空殼）
- Portal Next.js app skeleton

---

## 🧠 Output

✔ 可運行 repo
✔ CI pipeline 可跑
✔ apps/ + packages/ 結構完成

### ✅ Phase 0 執行現況（2026-05-15）

- Monorepo 結構已建立：`apps/`, `packages/`, `registry/`, `tooling/`
- pnpm workspace 與 turborepo 基線已建立：`pnpm-workspace.yaml`, `turbo.json`
- Apps 空殼已建立：
  - `apps/portal`（App Router skeleton + `/docs` placeholder）
  - `apps/storybook`（baseline + empty component index）
- Packages 空殼已建立：`ui`, `tokens`, `utils`, `icons`, `tailwind`, `eslint-config`, `tsconfig`
- CI workflow 已建立：
  - `.github/workflows/phase0-foundation-ci.yml`
  - `.github/workflows/netlify-preview.yml`
- 機器驗證 gate 已建立：
  - `pnpm test`（unit/integration baseline）
  - `pnpm storybook:test`（storybook interaction baseline）
  - `pnpm test:visual`（Playwright visual baseline）
  - `pnpm design:compliance`（設計合規檢查）
  - `pnpm guard:phase0`（Phase 0 邊界守門）
  - `pnpm verify:preview-only`（部署環境守門）
- Netlify preview wiring 已建立：
  - `tooling/deploy/netlify/portal.toml`
  - `tooling/deploy/netlify/storybook.toml`
- 測試與合規基線檔案已建立：
  - `vitest.workspace.ts`, `vitest.config.ts`, `tooling/test/vitest.setup.ts`
  - `playwright.config.ts`, `tooling/test/playwright.setup.ts`
  - `tooling/ci/design-compliance.mjs`

---

# 🎨 Phase 1：Design Source Integration（最關鍵）

## 🎯 目標

建立「design system HTML → engineering system」的轉換能力。

---

## 📦 Features

### 1.1 Design System HTML Parser

來源：

```txt
docs/design/trendlink-design-system.html
```

功能：

- parse color system
- parse typography system
- parse spacing system
- parse radius system
- parse shadow system

---

### 1.2 Token Schema Definition

建立：

- tokens.json schema
- css variables mapping rule
- tailwind mapping layer

---

### 1.3 Token Generator Pipeline

輸出：

- CSS Variables
- Tailwind theme config
- tokens package

---

## 🧠 Output

✔ design system → tokens pipeline
✔ tokens package 可使用
✔ 無 hardcoded design values

---

# 🧱 Phase 2：UI Component System（Shadcn Core）

## 🎯 目標

建立完全 token-driven UI system

---

## 📦 Features

### 2.1 Base UI Components

- Button
- Input
- Checkbox
- Radio
- Select
- Dialog

---

### 2.2 Component Architecture

```txt
ui/
patterns/
blocks/
layouts/
```

---

### 2.3 Design Compliance Layer

- enforce token usage
- prevent raw Tailwind values
- ensure HTML-based styling consistency

---

## 🧠 Output

✔ 可用 UI library
✔ 完全 design-system driven

---

# 📘 Phase 3：Documentation System（Nextra）

## 🎯 目標

建立正式 design system knowledge layer

---

## 📦 Features

### 3.1 Nextra Docs Setup

- Next.js + Nextra integration
- MDX support
- sidebar navigation

---

### 3.2 Documentation Content

- Design Principles
- Token Specification
- Component Guidelines
- Accessibility Rules
- Architecture Overview
- Contribution Guide

---

### 3.3 Design Sync Rule

Docs 必須：

- 完全對齊 design system HTML
- 與 Storybook UI 一致

---

## 🧠 Output

✔ 可讀文件系統
✔ 可維護 design knowledge base

---

# 🎬 Phase 4：Storybook System（UI Playground）

## 🎯 目標

建立 component interaction layer

---

## 📦 Features

### 4.1 Storybook Setup

- Vite-based Storybook
- addon-essentials
- accessibility addon

---

### 4.2 Story Requirements

- 每個 component 必須有 stories
- states coverage（loading / error / disabled）
- interaction testing

---

### 4.3 Visual Compliance

- token-based styling only
- no deviation from design system HTML

---

## 🧠 Output

✔ UI sandbox
✔ interaction testing system

---

# 📦 Phase 5：Registry System（Shadcn Distribution）

## 🎯 目標

建立跨專案 UI distribution system

---

## 📦 Features

### 5.1 Registry Core

- registry.json
- component manifest
- versioning system

---

### 5.2 Shadcn Integration

- `shadcn add` support
- file-based copy distribution

---

### 5.3 Compliance Rule

- registry components MUST follow design system HTML

---

## 🧠 Output

✔ reusable component distribution system

---

# 🌐 Phase 6：Portal（Product Layer）

## 🎯 目標

建立 Design System 對外入口

---

## 📦 Features

### 6.1 Landing Page

- system introduction
- navigation hub

---

### 6.2 Docs Integration (Nextra)

- /docs routing
- full documentation system

---

### 6.3 Navigation Hub

- Storybook link
- Docs link
- GitHub link

---

## 🧠 Output

✔ 完整 design system portal

---

# 🚀 Phase 7：Production Hardening

## 🎯 目標

讓系統可投入 production 使用

---

## 📦 Features

### 7.1 Testing Hardening

- unit tests
- visual regression
- interaction tests

---

### 7.2 CI/CD Hardening

- design compliance check
- token validation
- build verification

---

### 7.3 Versioning System

- changesets
- semantic versioning
- changelog automation

---

## 🧠 Output

✔ production-ready design system

---

# 📊 Overall Execution Flow

```txt
Phase 0 → Foundation
Phase 1 → Design Tokens (MOST CRITICAL)
Phase 2 → UI System
Phase 3 → Docs (Nextra)
Phase 4 → Storybook
Phase 5 → Registry
Phase 6 → Portal
Phase 7 → Production Hardening
```
