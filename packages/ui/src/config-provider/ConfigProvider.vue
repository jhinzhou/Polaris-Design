<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { polarisLocaleKey } from '../locale/context'
import { zhCN } from '../locale/zh-cn'
import type { PolarisLocale } from '../locale/types'

const props = defineProps<{ locale?: PolarisLocale }>()
const parentLocale = inject(polarisLocaleKey, computed(() => zhCN))
const locale = computed(() => props.locale ?? parentLocale.value)

provide(polarisLocaleKey, locale)
</script>

<template><slot /></template>
