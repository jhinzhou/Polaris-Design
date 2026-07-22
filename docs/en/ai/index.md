---
title: AI-friendly Components
description: Machine-readable contracts for component discovery and generation
---

# AI-friendly Components

Polaris treats documentation as structured product data. Component names, categories, props, events, recommended scenarios, constraints, accessibility notes and examples share one manifest source.

## Canonical resources

| Resource | Purpose |
| --- | --- |
| [`/llms.txt`](/llms.txt) | Stable entry points and generation rules |
| [`/ai/base-components.json`](/ai/base-components.json) | Machine-readable foundation component catalog |
| `@polaris/ui/manifest` | Runtime TypeScript registry |

Agents should select by semantics, reject prohibited scenarios, use only public props and slots, prefer `v-model`, and never depend on internal CSS selectors.

