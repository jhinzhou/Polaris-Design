<script setup lang="ts">
import { useLocale } from '../locale'

withDefaults(defineProps<{
  variant?: 'solid' | 'soft' | 'outline'
  color?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  dot?: boolean
  size?: 'small' | 'medium' | 'large'
  closable?: boolean
}>(), { variant: 'soft', color: 'default', size: 'medium' })
const emit = defineEmits<{ (e: 'close', event: MouseEvent): void }>()
const locale = useLocale()
</script>

<template>
  <span class="pl-tag" :class="[`pl-tag--${variant}`, `pl-tag--${color}`, `pl-tag--${size}`]">
    <span v-if="dot" class="pl-tag__dot" aria-hidden="true" />
    <slot />
    <button v-if="closable" class="pl-badge__remove" type="button" :aria-label="locale.aria.close" @click="emit('close', $event)">×</button>
  </span>
</template>
