---
title: Full and On-demand Imports
description: Choose between named, automatic, full and subpath imports
---

# Full and On-demand Imports

## Named imports (recommended)

```vue
<script setup lang="ts">
import { Button, Form, FormItem, Input } from '@polaris/ui'
</script>
```

Polaris exposes ESM named exports, allowing modern build tools to tree-shake unused component JavaScript. Shared token and component styles are imported once at the application entry.

## Automatic imports

```bash
pnpm add -D unplugin-vue-components
```

```ts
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

The default `Pl` prefix avoids collisions: `<PlButton />`, `<PlInput />`. Use `PolarisResolver({ prefix: '' })` only when your application controls all component names.

## Full installation

```ts
import { createApp } from 'vue'
import PolarisUI, { enUS } from '@polaris/ui'
import App from './App.vue'

const app = createApp(App)
app.use(PolarisUI, { prefix: 'Pl', locale: enUS })
app.mount('#app')
```

## Subpath imports

```ts
import Button from '@polaris/ui/button'
import Input from '@polaris/ui/input'
import { DatePicker, Upload } from '@polaris/ui/data-entry'
```

Prefer root named imports unless you intentionally enforce package-layer boundaries.

