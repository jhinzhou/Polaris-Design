import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { defineAsyncComponent } from 'vue'
import '@polaris/tokens/styles.css'
import '@polaris/ui/styles.css'
import './custom.css'
import Layout from './Layout.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePage', defineAsyncComponent(() => import('./components/HomePage.vue')))
    app.component('HomePageEn', defineAsyncComponent(() => import('./components/HomePageEn.vue')))
    app.component('ComponentCatalog', defineAsyncComponent(() => import('./components/ComponentCatalog.vue')))
    app.component('ComponentDetail', defineAsyncComponent(() => import('./components/ComponentDetail.vue')))
  }
} satisfies Theme
