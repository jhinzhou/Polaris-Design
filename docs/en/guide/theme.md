---
title: Theming
description: Configure light, dark, density and radius tokens
---

# Theming

Polaris components consume semantic Design Tokens through CSS variables. Theme changes do not re-register components or alter their DOM structure.

```ts
import { createThemeRuntime, darkTheme, defaultTheme } from '@polaris/tokens'

const theme = createThemeRuntime()
theme.apply(darkTheme)
theme.apply(defaultTheme)
theme.patch({ density: 'compact', radiusLevel: 'large' })
```

Create brand themes by merging the default rather than starting from an empty object:

```ts
import { defaultTheme, mergeTheme } from '@polaris/tokens'

const brandTheme = mergeTheme(defaultTheme, {
  name: 'Acme',
  tokens: { colors: { primary: '#4F46E5' } }
})
```

Validate themes from files, APIs or AI output with `parseTheme` before applying them. In SSR applications, import static styles on both server and client, and initialize `createThemeRuntime()` only in the browser.

