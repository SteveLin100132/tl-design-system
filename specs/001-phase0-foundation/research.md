# Phase 0 Research: Foundation 基礎建設（MUST 對齊）

## Decision 1: 憲章優先於衝突規格敘述

- Decision: 若 spec 與憲章 MUST 條款衝突，採用憲章作為執行依據，並要求回補 spec 修訂。
- Rationale: 憲章定義為最高治理規範，若不優先會使 CI 規範失效。
- Alternatives considered:
  - 延續 spec defer 策略：會持續違反原則 VI、VII。
  - 先修憲再實作：可行但會延遲現有合規風險修補。

## Decision 2: CI 必須納入完整測試與合規基線

- Decision: CI 需包含 lint、typecheck、build、unit test、storybook interaction test、visual regression、design compliance。
- Rationale: 直接對齊憲章原則 VI、VII，並建立可機器驗證的 merge gate。
- Alternatives considered:
  - 只保留 lint/typecheck/build：無法覆蓋 design compliance 風險。

## Decision 3: 視覺回歸採 Playwright baseline

- Decision: 以 Playwright 建立最小視覺回歸與 A11y 檢查流程，先覆蓋殼層頁面與 Storybook baseline。
- Rationale: Phase 0 雖無真實 UI 元件，仍可先建立可擴展的測試管線。
- Alternatives considered:
  - 後續階段才導入：會讓 CI 長期缺乏視覺/可存取性防線。

## Decision 4: Storybook 互動測試採 test-storybook 流程

- Decision: 啟用 Storybook interaction 測試命令與最小 smoke 測試案例。
- Rationale: 滿足「Storybook 必須支援互動測試」條款，且成本低。
- Alternatives considered:
  - 僅 build Storybook：無法驗證互動層行為。

## Decision 5: design compliance 先以機械式規則落地

- Decision: 在 Phase 0 先以路徑、關鍵字、輸出型態、token 使用規則建立腳本與 CI gate。
- Rationale: 可立即阻擋明顯違規，並保留後續擴展為 AST 或設計比對能力。
- Alternatives considered:
  - 純人工審查：一致性與可追溯性不足。

## Decision 6: 部署仍維持 Preview only

- Decision: Netlify 僅部署 portal/storybook Preview，維持 production guard。
- Rationale: 符合階段風險控制，且不與測試/CI MUST 衝突。
- Alternatives considered:
  - 啟用 production：不符合 Phase 0 目標。

## Decision 7: 工具鏈與版本策略維持既定標準

- Decision: 持續使用 pnpm workspace + turborepo，並鎖定 Node/pnpm 主版本。
- Rationale: 工具鏈穩定且已與現有倉庫一致。
- Alternatives considered:
  - 更換包管理器或任務編排器：會引入非必要遷移成本。

## Decision 8: 測試先建基線，不引入 UI 功能實作

- Decision: 僅建立測試骨架、檢查規則與最小樣本，不新增產品 UI 功能。
- Rationale: 同時滿足 Phase 邊界與 MUST 合規。
- Alternatives considered:
  - 為了測試而新增真實元件：違反 Phase 0 邊界。
