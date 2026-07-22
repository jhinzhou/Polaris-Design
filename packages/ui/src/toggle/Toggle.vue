<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue?: boolean; disabled?: boolean; variant?: 'default' | 'outline'; size?: 'small' | 'medium' | 'large'; ariaLabel?: string }>(), { modelValue: false, variant: 'default', size: 'medium' })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'change', value: boolean): void }>()
function toggle() { if (props.disabled) return; const next = !props.modelValue; emit('update:modelValue', next); emit('change', next) }
</script>
<template><button class="pl-toggle" :class="[`pl-toggle--${variant}`, `pl-toggle--${size}`]" type="button" :disabled="disabled" :aria-pressed="modelValue" :aria-label="ariaLabel" @click="toggle"><slot /></button></template>
