<script setup lang="ts">
import { PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'
const props = withDefaults(defineProps<{
  modelValue?: boolean; placement?: 'top' | 'right' | 'bottom' | 'left'; /** @deprecated 使用 placement */ side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'; width?: string | number; disabled?: boolean; modal?: boolean; closeOnEsc?: boolean; closeOnOutside?: boolean
}>(), { modelValue: false, placement: 'bottom', align: 'center', width: '320px', closeOnEsc: true, closeOnOutside: true })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'openChange', value: boolean): void; (e: 'open'): void; (e: 'close'): void }>()
function update(value: boolean) { if (props.disabled) return; emit('update:modelValue', value); emit('openChange', value); if (value) emit('open'); else emit('close') }
function onOutside(event: Event) { if (!props.closeOnOutside) event.preventDefault() }
function onEscape(event: Event) { if (!props.closeOnEsc) event.preventDefault() }
</script>
<template><PopoverRoot :open="props.modelValue" :modal="modal" @update:open="update"><PopoverTrigger as-child :disabled="disabled"><slot name="trigger" /></PopoverTrigger><PopoverPortal><PopoverContent class="pl-popover" :side="side ?? placement" :align="align" :side-offset="8" :style="{ width: typeof width === 'number' ? `${width}px` : width }" @pointer-down-outside="onOutside" @interact-outside="onOutside" @escape-key-down="onEscape"><slot /><slot name="arrow" /></PopoverContent></PopoverPortal></PopoverRoot></template>
