---
title: 主题系统
description: 使用 Design Token 配置 Polaris 浅色、深色、密度与圆角
---

# 主题系统

Polaris 组件只消费语义 Design Token。主题变化通过 CSS Variables 传递，不需要重新注册组件，也不会改变组件 DOM 结构。

## 默认主题

只引入静态样式即可使用默认浅色主题：

```ts
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'
```

默认主题使用 shadcn 风格的 Zinc 中性色：

```ts
import { defaultTheme } from '@polaris/tokens'

defaultTheme.tokens.colors.primary    // #18181B
defaultTheme.tokens.colors.background // #FAFAFA
defaultTheme.tokens.colors.surface    // #FFFFFF
defaultTheme.tokens.colors.border     // #E4E4E7
```

## 主题对象

主题是可序列化的结构化数据，可以保存、导入、导出，也可以交给 AI 或主题编辑器读取：

```json
{
  "name": "Polaris Default",
  "mode": "light",
  "density": "default",
  "radiusLevel": "medium",
  "tokens": {
    "colors": {
      "primary": "#18181B",
      "background": "#FAFAFA",
      "surface": "#FFFFFF"
    },
    "component": {
      "buttonHeight": 36,
      "inputHeight": 36,
      "tableRowHeight": 44
    }
  }
}
```

## 运行时切换

```ts
import {
  createThemeRuntime,
  darkTheme,
  defaultTheme
} from '@polaris/tokens'

const theme = createThemeRuntime()

theme.apply(darkTheme)    // 切换到深色主题
theme.apply(defaultTheme) // 恢复浅色主题
theme.reset()             // 恢复默认配置
```

运行时会把主题展平为 `--polaris-*` CSS Variables，并在根元素写入主题模式：

```html
<html data-polaris-theme="dark">
```

## 增量修改

只修改需要变化的 Token：

```ts
theme.patch({
  name: 'Brand Theme',
  tokens: {
    colors: {
      primary: '#4F46E5'
    }
  }
})
```

所有已渲染组件会立即响应，无需重新挂载。

## 密度与圆角

```ts
theme.patch({ density: 'compact' })
theme.patch({ density: 'comfortable' })

theme.patch({ radiusLevel: 'small' })
theme.patch({ radiusLevel: 'large' })
```

密度会统一缩放输入框、按钮和表格行高；圆角等级会统一缩放组件圆角。不要在业务页面逐组件覆盖高度或圆角。

## 自定义主题

建议基于默认主题创建，不要从空对象开始：

```ts
import { defaultTheme, mergeTheme } from '@polaris/tokens'

const brandTheme = mergeTheme(defaultTheme, {
  name: 'Acme',
  tokens: {
    colors: {
      primary: '#4F46E5',
      success: '#059669'
    }
  }
})
```

## 校验外部主题

从文件、接口或 AI 获得的主题必须先校验：

```ts
import { parseTheme } from '@polaris/tokens'

const result = parseTheme(untrustedTheme)
if (!result.success) {
  console.error(result.error.issues)
  return
}

theme.apply(result.data)
```

## SSR

静态 CSS 可以在服务端直接引入。`createThemeRuntime()` 默认访问 `document`，应在客户端生命周期中创建；详见 [TypeScript 与 SSR](/guide/typescript-ssr)。
