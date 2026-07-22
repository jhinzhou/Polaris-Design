<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../locale'

const props = withDefaults(defineProps<{
  variant?: 'solid' | 'soft' | 'outline'
  color?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'small' | 'medium' | 'large'
  closable?: boolean
  /** @deprecated 使用 closable */ removable?: boolean
}>(), { variant: 'soft', color: 'default', size: 'medium' })
const emit = defineEmits<{ (e: 'close', event: MouseEvent): void; /** @deprecated 使用 close */ (e: 'remove', event: MouseEvent): void }>()
const locale = useLocale()
const classes = computed(() => [`pl-badge--${props.variant}`, `pl-badge--${props.color}`, `pl-badge--${props.size}`])
function close(event: MouseEvent) { emit('close', event); emit('remove', event) }
</script>

<template>
  <span class="pl-badge" :class="classes">
    <slot />
    <button v-if="closable || removable" class="pl-badge__remove" type="button" :aria-label="locale.aria.close" @click="close">×</button>
  </span>
</template>
