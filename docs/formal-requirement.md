# Design System Requirement

---

# 1. 系統目標

本 Design System 用於建立一套可擴展、可版本化、可跨專案共享的 Frontend Design Infrastructure。

本系統同時作為：

- Design System Source of Truth 驅動系統
- UI Component System
- Design Token System
- Documentation System
- Cross-project Distribution System

---

# 2. 🎯 Design Source of Truth（最高優先級）

## 2.1 唯一設計來源

所有設計與視覺規範必須以以下文件為唯一來源：

```txt id="core-source"
docs/design/trendlink-design-system.html
```

---

## 2.2 強制規則（AI + Developer）

### 所有 UI / Design / Token 必須遵守：

- Color System
- Typography System
- Spacing System
- Radius System
- Shadow System
- Motion System
- Layout System
- Visual hierarchy

全部 **必須從該 HTML 文件推導**

---

## 2.3 禁止行為

❌ 不允許：

- 使用 Tailwind default theme 未映射值
- 自行定義 design tokens
- 偏離 design system 視覺規範
- 在 UI 中引入非 system style
- 在 Storybook / Portal 中使用非來源設計

---

## 2.4 強制行為

✅ 必須：

- tokens 必須由 design HTML 推導
- UI components 必須完全對齊 design system
- Portal / Storybook / Docs 必須一致
- CSS Variables 必須 traceable to design source

---

# 3. 系統架構（Monorepo）

```txt id="arch"
trendlink-design-system/
├─ apps/
│  ├─ portal/        # Landing + Nextra Docs Hub
│  ├─ storybook/     # UI Playground
│
├─ packages/
│  ├─ ui/            # Shadcn-based components
│  ├─ tokens/        # Derived from design system HTML
│  ├─ utils/
│  ├─ icons/
│  ├─ tailwind/
│  ├─ eslint-config/
│  ├─ tsconfig/
│
├─ registry/         # Shadcn registry distribution layer
├─ tooling/
├─ .github/
```

---

# 4. Portal（Design System Hub）

## 4.1 定位

Portal 是 Design System 的唯一入口網站：

- Landing Page（品牌入口）
- Documentation（Nextra）
- Navigation Hub

---

## 4.2 Pages Structure

```txt id="portal"
/
├─ Landing Page
├─ /docs (Nextra)
│   ├─ Getting Started
│   ├─ Design Principles
│   ├─ Tokens
│   ├─ Components Guide
│   ├─ Accessibility
│   ├─ Contribution Guide
│   ├─ Release Process
│   ├─ Architecture
│
├─ /components → Storybook redirect
├─ /tokens → token reference
```

---

## 4.3 Requirements

- 必須 SEO friendly
- 必須作為 system entry point
- 必須使用 design system HTML 作為 UI 基準
- 必須整合 Nextra Docs system

---

# 5. Documentation System（Nextra）

## 5.1 Engine

```txt id="docs-engine"
Nextra (Next.js-based documentation framework)
```

---

## 5.2 定位

Documentation 負責：

- Design System 規範
- Engineering Guidelines
- Token Specification
- Architecture Explanation
- Contribution Guide
- Accessibility Rules
- Release Process

---

## 5.3 與 Storybook 區分

| 系統        | 職責                                 |
| ----------- | ------------------------------------ |
| Nextra Docs | 規範 / 設計 / 架構                   |
| Storybook   | UI / Interaction / Component sandbox |

---

## 5.4 Design Source Binding

Docs 必須：

> 完全基於 `docs/design/trendlink-design-system.html`

---

# 6. Storybook（UI Playground）

## 6.1 定位

Storybook 僅作為：

> Component sandbox + interaction testing system

---

## 6.2 Requirements

- 所有 components 必須有 stories
- 必須包含 states（loading / error / disabled）
- 必須支援 accessibility addon
- 必須支援 interaction testing
- UI 必須完全符合 design system HTML

---

## 6.3 禁止事項

❌ 不可：

- 當作 documentation system
- 當作 landing page
- 偏離 design source

---

# 7. UI Component Library（packages/ui）

## 7.1 Design Principle

- 使用 Shadcn UI architecture
- feature-oriented structure（非 Atomic Design）

---

## 7.2 Structure

```txt id="ui"
components/
├─ ui/
├─ patterns/
├─ blocks/
├─ layouts/
```

---

## 7.3 Design Binding Rule

所有 components 必須：

> strictly follow `docs/design/trendlink-design-system.html`

---

## 7.4 Restrictions

❌ 不可：

- hardcoded colors
- direct Tailwind default usage
- non-token spacing

---

# 8. Design Token System

## 8.1 Source Pipeline

```txt id="tokens"
design HTML
→ token extraction
→ CSS variables
→ Tailwind theme
→ UI components
```

---

## 8.2 Requirements

- 100% derived from design HTML
- no manual token definition
- supports multi-theme extension
- fully traceable

---

# 9. Registry（Shadcn Distribution Layer）

## 9.1 定位

Source-based component distribution system

---

## 9.2 Behavior

- components copied into consumer apps
- no runtime dependency
- `shadcn add` mechanism

---

## 9.3 Design Rule

Registry components：

> must be fully aligned with design system HTML

---

# 10. Monorepo Architecture

- pnpm workspace
- Turborepo

---

## Responsibilities

- shared config
- shared build system
- shared dependencies
- unified versioning

---

# 11. Testing Strategy

## 11.1 Unit Testing

- Vitest
- React Testing Library

---

## 11.2 Visual Regression

- Chromatic（preferred）
- Playwright screenshot

---

## 11.3 Storybook Testing

- interaction testing
- accessibility testing

---

## 11.4 Design Compliance Testing（新增核心）

CI 必須驗證：

- token 是否來源於 design HTML
- 是否存在 hardcoded values
- UI 是否偏離 design system
- spacing / color 是否違規

---

# 12. CI/CD Pipeline

## 12.1 CI（GitHub Actions）

- lint
- typecheck
- unit test
- storybook build
- visual regression
- design compliance check

---

## 12.2 CD（Netlify）

- Portal deployment
- Storybook deployment
- PR preview deployment

---

## 12.3 Flow

```txt id="cicd"
GitHub → CI Validation → Netlify Deploy
```

---

# 13. Development Workflow

```txt id="workflow"
Design System HTML
        ↓
Token Extraction
        ↓
UI Components (Shadcn-based)
        ↓
Storybook Validation
        ↓
Unit + Visual Testing
        ↓
Registry Distribution
        ↓
Nextra Docs Integration
        ↓
Portal Deployment (Netlify)
```

---

# 14. Development Standards

## 14.1 Code Standards

- TypeScript strict
- ESLint
- Prettier
- JSDoc required

---

## 14.2 Engineering Principles

- DRY
- SOLID
- Composition over inheritance
- Minimal coupling

---

## 14.3 Accessibility

- WCAG compliance
- keyboard navigation
- focus management
- contrast validation

---

# 15. Versioning & Release

- Semantic Versioning
- Changesets-based workflow
- automatic changelog generation
- per-package versioning

---

# 16. System Summary（核心定義）

本 Design System 的唯一設計來源為：

```txt id="final-source"
docs/design/trendlink-design-system.html
```

所有系統層級：

- Portal（Docs + Landing）
- Nextra Docs
- Storybook UI
- UI Components
- Tokens
- Registry

皆必須由此設計來源驅動並保持一致。
