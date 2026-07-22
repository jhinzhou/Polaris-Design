# Polaris Design

面向 **人与 AI** 的企业前端能力系统。不是一个普通组件库，而是一套按自由度分层控制的能力体系：

```text
主题系统        控制视觉自由度      packages/tokens
基础组件库      控制 UI 实现自由度   packages/ui
业务组件库      控制业务表达自由度   packages/business-ui
组件 Manifest   控制 AI 选择自由度   packages/ui/src/manifest.ts + packages/business-ui/**/manifest.ts
页面定义        控制页面组合自由度   apps/playground
```

## 依赖方向（单向）

```text
tokens  ←  ui  ←  business-ui  ←  apps / theme-studio / docs
```

- 组件库**不依赖**主题配置页
- 主题配置页依赖组件库（吃自己的狗粮）
- 业务项目只依赖 tokens / ui / business-ui

## 快速开始

```bash
pnpm install
pnpm dev:studio       # 主题配置页
pnpm dev:playground   # 客户授权列表验收页
pnpm docs:dev         # 高级组件文档站
pnpm build            # 类型检查 + 文档站 + 两个应用的生产构建
```

## 文档站部署

仓库通过 GitHub Actions 将 VitePress 文档部署到 GitHub Pages。每次向 `main` 分支推送代码时会自动构建并发布，也可以在 Actions 页面手动运行 `Deploy documentation to GitHub Pages` 工作流。

首次使用时，请在仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。部署完成后，文档地址为：

<https://jhinzhou.github.io/Polaris-Design/>

## 核心原则

1. 组件 CSS **只允许**使用 `var(--polaris-*)` 令牌，禁止写死颜色/尺寸。
2. 表单组件 Props/Events 命名统一（`modelValue` / `update:modelValue`）。
3. 77 个基础组件共用机器可读 Manifest；业务组件追加 Zod Schema，AI 可读、可校验、可组合。
4. 主题配置只暴露有限 Token，换取全局一致性。

## 基础组件

基础层采用 shadcn 的设计方法：组件源码归项目所有，复杂交互原语由 Reka UI 提供，外观由 Polaris Token 统一控制。当前覆盖操作、表单、数据展示、导航、反馈、浮层、展开收起和布局八类共 77 个顶层组件，另提供企业页面布局与复合组件子部件。

```ts
import { Button, Card, Input, Select } from '@polaris/ui'
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'
```

组件清单可从 `@polaris/ui/manifest` 读取；文档构建时还会生成 `docs/public/ai/base-components.json` 与 `docs/public/llms.txt`。
