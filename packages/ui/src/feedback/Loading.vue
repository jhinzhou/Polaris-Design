<script setup lang="ts">
withDefaults(defineProps<{ text?: string; size?: 'small' | 'medium' | 'large'; fullscreen?: boolean; overlay?: boolean }>(), { size: 'medium' })
</script>

<template>
  <span class="pl-loading" :class="[`pl-loading--${size}`, { 'pl-loading--fullscreen': fullscreen, 'pl-loading--overlay': overlay }]" role="status" aria-live="polite">
    <slot name="icon"><span class="pl-loading__spinner" aria-hidden="true" /></slot>
    <span v-if="text || $slots.default"><slot>{{ text }}</slot></span>
  </span>
</template>
