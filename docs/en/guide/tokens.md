---
title: Design Tokens
description: The stable visual contract behind Polaris components
---

# Design Tokens

Component styles must use Polaris tokens for colors, typography, spacing, radius and control dimensions.

```css
.pl-btn {
  height: var(--polaris-button-height);
  border-radius: var(--polaris-radius-md);
  background: var(--polaris-color-primary);
}
```

Do not hard-code brand colors, arbitrary dimensions or internal component selectors in product code. A deliberately limited token surface keeps the system consistent, themeable and machine-readable.

| Group | Purpose |
| --- | --- |
| `colors` | Semantic surfaces, text, borders and statuses |
| `typography` | Font family, size, weight and line height |
| `spacing` | Shared spacing scale |
| `radius` | Radius levels controlled by `radiusLevel` |
| `component` | Shared button, input, table and dialog dimensions |

