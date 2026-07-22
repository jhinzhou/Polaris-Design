<script setup lang="ts">
import { computed, provide } from 'vue'
import { buttonGroupKey } from './context'

const props = withDefaults(defineProps<{
  orientation?: 'horizontal' | 'vertical'
  disabled?: boolean
  label?: string
}>(), { orientation: 'horizontal', disabled: false })

provide(buttonGroupKey, computed(() => props.orientation))
</script>

<template>
  <div
    class="pl-button-group"
    :class="`pl-button-group--${orientation}`"
    role="group"
    :aria-label="label"
    :aria-disabled="disabled || undefined"
    :data-orientation="orientation"
    :data-disabled="disabled || undefined"
  >
    <slot />
  </div>
</template>
