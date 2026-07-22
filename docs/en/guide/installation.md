---
title: Installation
description: Install Polaris Design and configure global styles
---

# Installation

## Install dependencies

```bash
pnpm add @polaris/ui @polaris/tokens
```

Vue is a peer dependency. The officially supported runtime is Vue `^3.5.0`.

## Vite entry

```ts
import { createApp } from 'vue'
import App from './App.vue'

import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'

createApp(App).mount('#app')
```

Token styles must be imported before component styles. Components consume semantic CSS variables, so themes can change at runtime without reloading component CSS.

## TypeScript

TypeScript is optional for consumers. For typed projects, use a modern bundler configuration:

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

Props, events, slots and `v-model` contracts are typed. Full installation also augments Vue `GlobalComponents`.

## Verify the setup

```vue
<script setup lang="ts">
import { Button } from '@polaris/ui'
</script>

<template><Button>Polaris is ready</Button></template>
```

If the component renders without styles, verify that both CSS files are present and ordered correctly.

