<script setup lang="ts">
import { ref } from 'vue'
import { createThemeRuntime, defaultTheme, darkTheme } from '@polaris/tokens'
import { providePermissions } from '@polaris/business-ui'
import AuthorizationListPage from './AuthorizationListPage.vue'

// 应用根部注入权限码（真实项目来自登录态）。
providePermissions(new Set(['auth:create', 'auth:revoke']))

// 主题运行时：验证「主题可实时切换」。
const runtime = createThemeRuntime()
const dark = ref(false)
function toggleTheme() {
  dark.value = !dark.value
  runtime.apply(dark.value ? darkTheme : defaultTheme)
}
</script>

<template>
  <AuthorizationListPage :dark="dark" @toggle-theme="toggleTheme" />
</template>
