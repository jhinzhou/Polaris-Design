---
title: TypeScript and SSR
description: Template types, SSR boundaries and Nuxt integration
---

# TypeScript and SSR

Named imports provide typed props, events, slots and models. Automatic imports should generate a declaration file with `unplugin-vue-components` and include it in `tsconfig.json`.

Polaris components can be imported during Vite SSR, VitePress and Nuxt rendering. Browser-dependent theme mutation must run on the client:

```ts
if (typeof window !== 'undefined') {
  const theme = createThemeRuntime()
  theme.apply(defaultTheme)
}
```

Static token and component CSS should still be imported for SSR output to avoid a flash before hydration.

For Nuxt, install the plugin through `nuxtApp.vueApp.use(PolarisUI)`. Pass the same locale on server and client, especially for calendar formatting.

