<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { computed } from 'vue'
import { useData } from 'vitepress'
import { ConfigProvider, enUS, zhCN } from '@polaris/ui'
const { Layout } = DefaultTheme
const { lang } = useData()
const componentLocale = computed(() => lang.value.startsWith('en') ? enUS : zhCN)
</script>

<template>
  <ConfigProvider :locale="componentLocale">
    <Layout>
      <template #nav-bar-title-after>
        <span class="pl-docs-version">v0.3</span>
      </template>
      <template #layout-bottom>
        <div class="pl-docs-noise" aria-hidden="true" />
      </template>
    </Layout>
  </ConfigProvider>
</template>
