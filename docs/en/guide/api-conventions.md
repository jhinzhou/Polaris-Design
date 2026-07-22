---
title: Component API Conventions
description: Stable naming for props, events, slots and controlled state
---

# Component API Conventions

All controllable primary values use `modelValue` and `update:modelValue`, exposed as `v-model`. Incremental input uses `input`; committed user changes use `change`.

Overlays use `modelValue`, `openChange`, `placement`, `closeOnOutside` or `closeOnOverlay`, and `closeOnEsc`. Dismissible content uses `closable` and emits `close`.

Form controls share `disabled`, `readonly`, `size`, `clearable`, `name`, `autofocus`, `autocomplete` and `ariaLabel`. Sizes are always `small`, `medium` or `large`.

Slots are role-based: `title`, `description`, `prefix`, `suffix`, `action`, `footer`, `trigger`, `item`, `option`, `empty` and `loading`. Product code should not depend on internal classes or DOM structure.

The same contract powers TypeScript declarations, human documentation and the machine-readable component manifest.

