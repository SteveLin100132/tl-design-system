# Phase 0 Research: Foundation 基礎建設

## Decision 1: Monorepo 工具鏈採 pnpm workspace + turborepo

- Decision: 採用 pnpm workspace 進行依賴連結，turborepo 負責任務圖、快取與平行執行。
- Rationale: 符合規格 FR-002/003/004，且可直接支持後續多 package 擴展。
- Alternatives considered:
  - npm workspaces: 可行但在 workspace 管理與效能策略上不如既有規格一致。
  - yarn workspaces: 不符合明確「必須使用 pnpm」約束。

## Decision 2: Phase 任務切分為 0A~0F

- Decision: 使用 0A Repository Bootstrap、0B Workspace/Package、0C App Shell、0D Tooling、0E CI/CD、0F Deployment。
- Rationale: 與使用者要求一致，且可形成清楚依賴順序與可平行分組。
- Alternatives considered:
  - 單一大階段一次完成: 依賴不透明，不利於驗證與追蹤風險。

## Decision 3: CI 以「可執行基線」為目標，排除 Phase 0 禁止檢查

- Decision: CI 僅包含 lint/typecheck/build/storybook build，且排除 design validation、token validation、visual regression。
- Rationale: 符合 FR-013/014 與 Phase 0 範圍限制。
- Alternatives considered:
  - 提前啟用 design/visual 檢查: 會提前導入 Phase 1/4 能力，違反本階段邊界。

## Decision 4: 邊界違規採 CI 自動阻擋

- Decision: 以路徑、關鍵字、輸出型態三類規則在 CI 阻擋 Phase 0 違規內容。
- Rationale: 來源於澄清決策，可降低純人工審查遺漏風險。
- Alternatives considered:
  - 僅人工 Code Review: 可執行但一致性不足。
  - 僅 warning 不阻擋: 無法保證 FR-016 目標。

## Decision 5: 部署策略採 Netlify Preview only

- Decision: portal 與 storybook 皆僅提供 preview 部署，不啟用 production。
- Rationale: 符合 FR-015 與 SC-006，兼顧可驗證與低風險。
- Alternatives considered:
  - 直接 production deploy: 與 Phase 0 風險控制策略衝突。

## Decision 6: 版本策略鎖定 Node/pnpm 主版本

- Decision: 鎖定 Node 與 pnpm 主版本，允許修訂版浮動。
- Rationale: 在重現性與維運彈性間取得平衡，符合 FR-019。
- Alternatives considered:
  - 完全不鎖版本: 容易造成 CI 與本地漂移。
  - 鎖到精確版本: 維護成本較高。

## Decision 7: Turborepo 快取策略採本地 + CI，無外部遠端快取

- Decision: 使用本地快取與 CI 快取，不使用外部遠端快取服務。
- Rationale: 符合 FR-020，降低 Phase 0 外部依賴與治理複雜度。
- Alternatives considered:
  - 外部遠端快取: 對後續可有價值，但非本階段必要能力。

## Decision 8: Shared config package 先建空殼可用性

- Decision: 先交付 tsconfig/eslint/prettier/tailwind 可被匯入與套用的基線設定，不加入 design tokens。
- Rationale: 同時滿足 FR-010/011/012/017 與 phase 邊界。
- Alternatives considered:
  - 直接導入 token 映射: 屬於後續 phase。
