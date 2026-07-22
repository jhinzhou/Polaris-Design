<script setup lang="ts">
import { computed } from 'vue'
import { Button } from '@polaris/ui'
import type { Size, Variant } from '@polaris/ui'
import { useHasPermission } from './context'

/** 带权限校验的按钮。无权限时按 fallback 隐藏或禁用，业务页无需手写权限判断。 */
const props = withDefaults(
  defineProps<{
    permission?: string
    variant?: Variant
    size?: Size
    loading?: boolean
    disabled?: boolean
    /** 无权限时的表现：hide 隐藏、disable 禁用。 */
    fallback?: 'hide' | 'disable'
  }>(),
  { variant: 'primary', size: 'medium', fallback: 'hide' }
)

const emit = defineEmits<{ (e: 'click', ev: MouseEvent): void }>()

const hasPermission = useHasPermission()
const allowed = computed(() => hasPermission(props.permission))
const visible = computed(() => allowed.value || props.fallback === 'disable')
</script>

<template>
  <Button
    v-if="visible"
    :variant="variant"
    :size="size"
    :loading="loading"
    :disabled="disabled || !allowed"
    @click="emit('click', $event)"
  >
    <slot />
  </Button>
</template>
