---
title: 快速开始
description: 在 Vue 3 项目中安装并使用 Polaris Design
---

# 快速开始

Polaris Design 是面向企业产品的 Vue 3 组件库。当前提供 **77 个顶层组件**，覆盖通用、布局、数据录入、数据展示、导航与反馈；复杂交互基于 Reka UI，视觉由统一 Design Token 驱动。

## 环境要求

- Vue `^3.5.0`
- 支持 ESM 的现代构建工具，推荐 Vite
- TypeScript `5.x`（可选，但推荐）

## 安装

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

## 引入基础样式

在应用入口引入一次 Token 和组件样式。顺序不能颠倒：

```ts
// src/main.ts
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'
```

## 使用第一个组件

推荐使用命名导入。未使用的组件可以被现代构建工具 Tree Shaking：

```vue
<script setup lang="ts">
import { Button, Card, Input } from '@polaris/ui'
import { ref } from 'vue'

const projectName = ref('')
</script>

<template>
  <Card title="创建项目" description="为项目设置一个清晰的名称。">
    <Input v-model="projectName" placeholder="项目名称" />

    <template #footer>
      <Button :disabled="!projectName">创建项目</Button>
    </template>
  </Card>
</template>
```

## 接入方式怎么选

| 方式 | 适用场景 | 包体积 | 推荐度 |
| --- | --- | --- | --- |
| 命名按需导入 | 绝大多数生产应用 | 只包含使用的组件 JS | 推荐 |
| 自动按需导入 | 组件使用频繁、希望模板零 import | 只包含使用的组件 JS | 推荐 |
| 全量注册 | 内部平台、原型、迁移期 | 包含全部组件 | 按需使用 |
| 组件路径导入 | 需要严格控制依赖边界 | 单组件或组件组 | 高级用法 |

详见[导入方式](/guide/imports)。

## 下一步

- [安装与项目配置](/guide/installation)
- [全量与按需导入](/guide/imports)
- [国际化](/guide/i18n)
- [主题系统](/guide/theme)
- [组件 API 规范](/guide/api-conventions)
- [TypeScript 与 SSR](/guide/typescript-ssr)
- [浏览全部组件](/components/)
