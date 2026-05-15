# Quickstart: Phase 0 Foundation（MUST 對齊）

本指南用於驗證 Phase 0 基礎建設是否符合憲章要求的測試與 CI 合規關卡。

## 1. 前置條件

- Node.js：20.x 主版本
- pnpm：9.x 主版本
- Git：可用

## 2. 安裝與初始化

```bash
pnpm install
```

預期結果：workspace 相依可解析，安裝成功。

## 3. 本地驗證流程（完整 MUST）

依序執行：

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test
pnpm --filter @trendlink/storybook build
pnpm --filter @trendlink/storybook test-storybook
pnpm run test:visual
pnpm run design:compliance
```

預期結果：全部命令成功。

## 4. 啟動空殼應用

### portal

```bash
pnpm --filter @trendlink/portal dev
```

檢查：

- root 路由顯示 skeleton landing。
- `/docs` 路由為 placeholder。
- 僅有 base layout，不含正式文件內容。

### storybook

```bash
pnpm --filter @trendlink/storybook dev
```

檢查：

- 可啟動 Storybook baseline。
- 僅存在 empty component index。
- 無真實 UI stories/components。

## 5. CI 驗證對照（必跑）

GitHub Actions 必須執行並通過：

- lint
- typecheck
- full workspace build
- unit test
- storybook build
- storybook interaction test
- visual regression
- design compliance

## 6. 邊界檢查（Phase 0 禁止項）

以下內容一旦出現，CI guard 應阻擋：

- UI 元件實作
- design token values
- design system 功能邏輯

## 7. 部署驗證

- portal：Netlify preview 部署成功
- storybook：Netlify preview 部署成功
- production：不得觸發部署

## 8. 完成判定

若本地與 CI 驗證皆成功，且無任何 Phase 0 禁止項，即可進入 `/speckit.tasks` 生成對應任務。

## 9. 注意事項

若本機缺少 pnpm 或測試雲端服務憑證，可先完成 lint/typecheck/build 與 guard 腳本，再於 CI 補齊 visual regression 與 design compliance 最終驗證。
