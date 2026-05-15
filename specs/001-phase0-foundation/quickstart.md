# Quickstart: Phase 0 Foundation

本指南用於驗證 Phase 0 基礎建設是否可在本地與 CI 以相同方式運作。

## 1. 前置條件

- Node.js：使用專案鎖定主版本
- pnpm：使用專案鎖定主版本
- Git：可用

## 2. 安裝與初始化

```bash
pnpm install
```

預期結果：workspace 相依可解析，安裝成功。

## 3. 本地驗證流程

依序執行：

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm --filter storybook build
```

預期結果：全部命令成功。

## 4. 啟動空殼應用

### portal

```bash
pnpm --filter portal dev
```

檢查：

- root 路由顯示 skeleton landing
- `/docs` 路由為 placeholder
- 僅有 base layout，不含正式文件內容

### storybook

```bash
pnpm --filter storybook dev
```

檢查：

- 可啟動 Storybook baseline
- 僅存在 empty component index
- 無真實 UI stories/components

## 5. CI 驗證對照

GitHub Actions 必須執行並通過：

- lint
- typecheck
- full workspace build
- storybook build

Phase 0 禁止啟用：

- design validation
- token validation
- visual regression

## 6. 邊界檢查（Phase 0 禁止項）

以下內容一旦出現，CI guard 應阻擋：

- UI 元件實作
- design token values
- design system 業務邏輯

## 7. 部署驗證

- portal：Netlify preview 部署成功
- storybook：Netlify preview 部署成功
- production：不得觸發部署

## 8. 完成判定

若本地與 CI 驗證皆成功，且無任何 Phase 0 禁止項，則可進入下一步 `/speckit.tasks`。

## 9. 本次實作 Smoke 記錄（2026-05-15）

本次在本地已執行並通過以下 script-based 驗證：

```bash
node tooling/verify/workspace-linking.mjs
node tooling/verify/turbo-foundation.mjs
node tooling/verify/app-shell-boundary.mjs
node tooling/ci/phase0-guard.mjs
node tooling/deploy/preview-only-guard.mjs
```

說明：當前環境未提供 `pnpm` 可執行檔，因此 `pnpm install/lint/typecheck/build` 未在本機執行；需於具備 pnpm 的環境或 CI 中完成最終命令級驗證。
