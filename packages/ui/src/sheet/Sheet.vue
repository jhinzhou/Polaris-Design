<script setup lang="ts">
import { X } from '@lucide/vue'
import { DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from 'reka-ui'
import { useLocale } from '../locale'
const props = withDefaults(defineProps<{
  modelValue: boolean; title?: string; description?: string
  placement?: 'top' | 'right' | 'bottom' | 'left'; /** @deprecated 使用 placement */ side?: 'top' | 'right' | 'bottom' | 'left'
  size?: 'small' | 'medium' | 'large'; closable?: boolean; closeOnOverlay?: boolean; closeOnEsc?: boolean; destroyOnClose?: boolean
}>(), { placement: 'right', size: 'medium', closable: true, closeOnOverlay: true, closeOnEsc: true })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'openChange', value: boolean): void; (e: 'open'): void; (e: 'close'): void }>()
const locale = useLocale()
function update(value: boolean) { emit('update:modelValue', value); emit('openChange', value); if (value) emit('open'); else emit('close') }
function onOutside(event: Event) { if (!props.closeOnOverlay) event.preventDefault() }
function onEscape(event: Event) { if (!props.closeOnEsc) event.preventDefault() }
</script>
<template><DialogRoot :open="props.modelValue" @update:open="update"><DialogPortal><DialogOverlay class="pl-dialog__overlay" /><DialogContent v-if="!destroyOnClose || modelValue" class="pl-sheet" :class="[`pl-sheet--${side ?? placement}`, `pl-sheet--${size}`]" @pointer-down-outside="onOutside" @interact-outside="onOutside" @escape-key-down="onEscape"><header class="pl-sheet__header"><div><DialogTitle class="pl-sheet__title"><slot name="title">{{ title }}</slot></DialogTitle><DialogDescription v-if="description || $slots.description" class="pl-sheet__description"><slot name="description">{{ description }}</slot></DialogDescription></div><DialogClose v-if="closable" class="pl-icon-button" :aria-label="locale.aria.close"><slot name="close"><X :size="18" /></slot></DialogClose></header><div class="pl-sheet__body"><slot /></div><footer v-if="$slots.footer" class="pl-sheet__footer"><slot name="footer" /></footer></DialogContent></DialogPortal></DialogRoot></template>
