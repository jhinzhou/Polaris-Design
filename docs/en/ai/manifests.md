---
title: Component Manifest
description: The structured contract shared by documentation and AI tools
---

# Component Manifest

The manifest is the single source of truth for component discovery, API tables and code-generation validation.

```ts
import { getBaseComponentManifest } from '@polaris/ui/manifest'

const button = getBaseComponentManifest('Button')
button?.props
button?.usage.recommended
button?.usage.avoid
button?.accessibility
button?.example
```

Use [`/ai/base-components.json`](/ai/base-components.json) when a tool cannot import TypeScript modules directly.

