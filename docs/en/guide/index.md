---
title: Getting Started
description: Install and use Polaris Design in a Vue 3 application
---

# Getting Started

Polaris Design is a foundation component library for Vue 3 product interfaces. It provides 77 typed components across actions, forms, data display, navigation, feedback, overlays and layout. Complex interactions use Reka UI primitives; visual decisions come from shared Design Tokens.

## Requirements

- Vue `^3.5.0` is the officially supported runtime
- A modern ESM build tool; Vite is recommended
- TypeScript `5.x` is optional and recommended for type checking

JavaScript applications are supported and do not need to install TypeScript.

## Install

```bash
pnpm add @polaris/ui @polaris/tokens
```

Import tokens before component styles:

```ts
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'
```

## Use your first component

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, Card, Input } from '@polaris/ui'

const projectName = ref('')
</script>

<template>
  <Card title="Create project" description="Give the project a clear name.">
    <Input v-model="projectName" placeholder="Project name" />
    <template #footer>
      <Button :disabled="!projectName">Create project</Button>
    </template>
  </Card>
</template>
```

## Choose an integration mode

| Mode | Best for | Recommendation |
| --- | --- | --- |
| Named imports | Most production applications | Recommended |
| Automatic imports | Component-heavy templates | Recommended |
| Full installation | Internal platforms and prototypes | Use when coverage is high |
| Subpath imports | Strict dependency boundaries | Advanced |

Continue with [Installation](/en/guide/installation), [Import Modes](/en/guide/imports), [Internationalization](/en/guide/i18n), or browse the [Component Catalog](/en/components/).

