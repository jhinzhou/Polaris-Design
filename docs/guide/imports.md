---
title: 全量与按需导入
description: Polaris Design 的四种组件导入方式
---

# 全量与按需导入

Polaris 提供四种接入方式。生产应用默认推荐“命名按需导入”；大型内部平台可以使用全量注册；希望减少模板 import 时可以使用自动按需解析器。

## 命名按需导入（推荐）

从统一入口只导入页面实际使用的组件：

```vue
<script setup lang="ts">
import { Button, DatePicker, Form, FormItem, Input } from '@polaris/ui'
</script>

<template>
  <Form>
    <FormItem label="项目名称">
      <Input v-model="form.name" />
    </FormItem>
    <DatePicker v-model="form.startDate" />
    <Button native-type="submit">创建</Button>
  </Form>
</template>
```

`@polaris/ui` 使用 ESM 命名导出，并将 JavaScript 标记为无副作用；在 Vite 等现代构建工具中，未引用的组件可以被 Tree Shaking。

基础样式仍然只需全局引入一次：

```ts
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'
```

::: tip 为什么样式不是每个组件单独导入？
Polaris 的颜色、密度、圆角、焦点和浮层层级来自统一 Token。共享基础样式一次加载，可以避免按路由切分组件时发生主题闪烁，并保持所有组件的视觉契约一致。按需裁剪的是组件 JavaScript。
:::

## 自动按需导入

使用 `unplugin-vue-components` 后，可以直接在模板中使用组件。构建工具会自动生成 import 和模板类型声明。

安装开发依赖：

```bash
pnpm add -D unplugin-vue-components
```

配置 Vite：

```ts
// vite.config.ts
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import Components from 'unplugin-vue-components/vite'
import { PolarisResolver } from '@polaris/ui/resolver'

export default defineConfig({
  plugins: [
    vue(),
    Components({
      dts: 'src/components.d.ts',
      resolvers: [PolarisResolver()]
    })
  ]
})
```

默认使用 `Pl` 前缀，避免与业务组件或原生语义冲突：

```vue
<template>
  <PlCard title="账户信息">
    <PlInput v-model="name" placeholder="姓名" />
    <PlButton>保存</PlButton>
  </PlCard>
</template>
```

解析器默认自动引入 Token 与组件样式，不需要再在 `main.ts` 中重复导入。

如果项目希望使用无前缀组件名：

```ts
PolarisResolver({ prefix: '' })
```

此时模板可以写 `<Button />`，但要注意不要与项目自己的 `Button`、`Image`、`Link` 等组件重名。

如果项目已经统一管理样式：

```ts
PolarisResolver({ importStyle: false })
```

自动解析器只处理模板组件。组合式函数、Manifest、类型和程序化 API 仍然需要手动导入。

## 全量注册

全量注册符合标准 Vue Plugin 约定：

```ts
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import PolarisUI from '@polaris/ui'

import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'

const app = createApp(App)
app.use(PolarisUI)
app.mount('#app')
```

之后可以在任何模板中直接使用：

```vue
<template>
  <Card title="系统设置">
    <Switch v-model="enabled" label="启用通知" />
    <Button>保存</Button>
  </Card>
</template>
```

为全局组件添加统一前缀：

```ts
app.use(PolarisUI, { prefix: 'Pl' })
```

```vue
<template>
  <PlButton>保存</PlButton>
</template>
```

全量安装会注册 77 个顶层组件以及 Sidebar、ButtonGroup 等复合组件的公开子组件。适合组件覆盖率很高的内部平台；普通业务页面优先使用按需导入。

## 组件路径导入

核心组件提供稳定子路径，可以绕过统一入口：

```ts
import Button from '@polaris/ui/button'
import Input from '@polaris/ui/input'
import Dialog from '@polaris/ui/dialog'
```

扩展组件按能力分组导出：

```ts
import { AutoComplete, DatePicker, Upload } from '@polaris/ui/data-entry'
import { Calendar, Descriptions, Timeline } from '@polaris/ui/data-display'
import { Affix, BackTop, Space } from '@polaris/ui/general'
import { Menu, Notification, Steps } from '@polaris/ui/navigation-feedback'
```

除非正在建设更严格的分层包边界，否则推荐使用根入口命名导入，代码更统一，也更容易由 IDE 自动补全。

## 选择建议

```text
普通生产应用      → 命名按需导入
大量使用 UI 组件  → 自动按需导入 + Pl 前缀
内部平台/原型     → app.use(PolarisUI)
严格依赖边界      → 组件路径或能力分组导入
```
