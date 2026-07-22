---
title: 安装与项目配置
description: 安装 Polaris Design 并配置全局样式
---

# 安装与项目配置

## 安装依赖

::: code-group

```bash [pnpm]
pnpm add @polaris/ui @polaris/tokens
```

```bash [npm]
npm install @polaris/ui @polaris/tokens
```

```bash [yarn]
yarn add @polaris/ui @polaris/tokens
```

:::

`vue` 是 Peer Dependency，业务项目需要自行安装 Vue `^3.5.0`。

## Monorepo / Workspace

在 pnpm workspace 中，可以直接使用工作区版本：

```json
{
  "dependencies": {
    "@polaris/tokens": "workspace:*",
    "@polaris/ui": "workspace:*",
    "vue": "^3.5.0"
  }
}
```

## Vite 应用入口

```ts
import { createApp } from 'vue'
import App from './App.vue'

import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'

createApp(App).mount('#app')
```

Token 样式必须在组件样式之前引入。组件样式只消费语义变量，主题可以在运行时切换，不需要重新加载组件 CSS。

## TypeScript 配置

推荐使用 Vue 官方脚手架生成的 Bundler 模块解析配置：

```json
{
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "jsx": "preserve",
    "types": ["vite/client"]
  }
}
```

组件 Props、Events、Slots 和 `v-model` 均提供 TypeScript 类型。使用全量安装时，默认无前缀组件也会进入 Vue `GlobalComponents` 类型。

## 验证安装

```vue
<script setup lang="ts">
import { Button } from '@polaris/ui'
</script>

<template>
  <Button>Polaris 已就绪</Button>
</template>
```

如果组件可以渲染但没有样式，请首先确认两个 CSS 文件已经按正确顺序引入。

## 当前发布格式

Polaris 当前提供 ESM 入口，面向 Vite、Rollup、Rspack、Webpack 5 和支持现代 ESM 的 SSR 框架。当前不提供浏览器 `<script>` 标签直接加载的 UMD 版本。
