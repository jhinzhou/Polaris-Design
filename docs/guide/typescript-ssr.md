---
title: TypeScript 与 SSR
description: Polaris Design 的模板类型、SSR 和 Nuxt 接入方式
---

# TypeScript 与 SSR

## 模板类型

命名导入可以直接获得完整 Props、Events 和 Slots 类型：

```vue
<script setup lang="ts">
import { Select, type SelectOption } from '@polaris/ui'

const options: SelectOption<string>[] = [
  { label: '启用', value: 'enabled' },
  { label: '停用', value: 'disabled' }
]
</script>
```

`app.use(PolarisUI)` 全量安装时，无前缀组件会自动进入 Vue 的 `GlobalComponents` 类型。

自动按需导入时，建议让 `unplugin-vue-components` 生成类型文件：

```ts
Components({
  dts: 'src/components.d.ts',
  resolvers: [PolarisResolver()]
})
```

确保 `tsconfig.json` 包含生成的文件：

```json
{
  "include": ["src", "src/components.d.ts"]
}
```

## SSR 安全边界

组件可以在 Vite SSR、VitePress 和 Nuxt 的服务端渲染阶段导入。依赖浏览器状态的行为会在挂载后运行。

主题运行时会写入 `document.documentElement`，因此应在客户端初始化：

```ts
import { createThemeRuntime, defaultTheme } from '@polaris/tokens'

if (typeof window !== 'undefined') {
  const theme = createThemeRuntime()
  theme.apply(defaultTheme)
}
```

SSR 首屏仍应引入静态 Token 样式，避免水合前样式闪烁：

```ts
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'
```

## Nuxt 3/4

创建客户端与服务端共享的 Vue 插件：

```ts
// plugins/polaris.ts
import PolarisUI from '@polaris/ui'
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(PolarisUI)
})
```

如果只需要少量组件，仍建议在页面中使用命名导入；如果采用自动按需导入，则把 `PolarisResolver` 加入 Nuxt 的 Vite 插件配置。

## 类型与 Manifest

组件类型用于编译期校验，Manifest 用于运行时检索和 AI 生成约束：

```ts
import type { BaseComponentManifest } from '@polaris/ui/manifest'
import { getBaseComponentManifest } from '@polaris/ui/manifest'

const button: BaseComponentManifest | undefined =
  getBaseComponentManifest('Button')
```

不要从组件内部目录引用未导出的类型；公共类型统一从 `@polaris/ui` 或 `@polaris/ui/manifest` 导入。
