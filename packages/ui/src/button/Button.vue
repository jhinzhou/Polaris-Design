<script setup lang="ts">
import { computed } from 'vue'
import type { Size, Variant } from '../types'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    disabled?: boolean
    loading?: boolean
    loadingText?: string
    block?: boolean
    shape?: 'default' | 'round' | 'circle'
    autofocus?: boolean
    ariaLabel?: string
    /** 原生按钮类型，表单内默认为 button 以避免误提交。 */
    nativeType?: 'button' | 'submit' | 'reset'
  }>(),
  { variant: 'primary', size: 'medium', nativeType: 'button', shape: 'default' }
)

const emit = defineEmits<{ (e: 'click', ev: MouseEvent): void }>()

const classes = computed(() => [
  'pl-btn',
  `pl-btn--${props.variant}`,
  props.size !== 'medium' && `pl-btn--${props.size}`,
  props.block && 'pl-btn--block'
  , props.shape !== 'default' && `pl-btn--${props.shape}`
])

function onClick(ev: MouseEvent) {
  if (props.disabled || props.loading) return
  emit('click', ev)
}
</script>

<template>
  <button :class="classes" :type="nativeType" :disabled="disabled || loading" :autofocus="autofocus" :aria-label="ariaLabel" :aria-busy="loading || undefined" @click="onClick">
    <span v-if="loading" class="pl-btn__spinner" aria-hidden="true" />
    <slot v-else name="prefix" />
    <span v-if="loading && loadingText">{{ loadingText }}</span><slot v-else />
    <slot v-if="!loading" name="suffix" />
  </button>
</template>

<style scoped>
.pl-btn__spinner {
  width: 12px;
  height: 12px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: pl-spin 0.7s linear infinite;
}
@keyframes pl-spin { to { transform: rotate(360deg); } }
</style>
