<script setup lang="ts">
import { computed } from 'vue'
import { Tag } from '@polaris/ui'
import type { Status } from '@polaris/ui'
import type { AuthorizationStatusValue } from '../domain/types'

/** 展示授权状态。状态 → 颜色/文案的映射全库唯一，禁止业务页自行拼颜色。 */
const props = defineProps<{ value: AuthorizationStatusValue }>()

const MAP: Record<AuthorizationStatusValue, { label: string; status: Status }> = {
  authorized: { label: '已授权', status: 'success' },
  pending: { label: '待授权', status: 'warning' },
  revoked: { label: '已撤销', status: 'danger' },
  expired: { label: '已过期', status: 'info' }
}

const meta = computed(() => MAP[props.value])
</script>

<template>
  <Tag :status="meta.status" dot>{{ meta.label }}</Tag>
</template>
