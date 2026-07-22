<script setup lang="ts">
import {
  DialogRoot, DialogPortal, DialogOverlay, DialogContent,
  DialogTitle, DialogDescription, DialogClose
} from 'reka-ui'
import { useLocale } from '../locale'

/**
 * 底层由 Reka Dialog 驱动：Portal、焦点陷阱、Esc 关闭、滚动锁定、
 * aria 属性与返回焦点均由 Reka 处理。外观只用 var(--polaris-*)。
 * Props / Events 契约与旧实现一致。
 */
const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    description?: string
    width?: string | number
    fullscreen?: boolean
    closable?: boolean
    closeOnOverlay?: boolean
    closeOnEsc?: boolean
    destroyOnClose?: boolean
  }>(),
  { width: '520px', closable: true, closeOnOverlay: true, closeOnEsc: true }
)

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'openChange', v: boolean): void
  (e: 'open'): void
  (e: 'close'): void
}>()
const locale = useLocale()

function onOpenChange(open: boolean) {
  emit('update:modelValue', open)
  emit('openChange', open)
  if (open) emit('open')
  else emit('close')
}
function onOverlayPointer(e: Event) {
  if (!props.closeOnOverlay) e.preventDefault()
}
function onEscape(e: Event) { if (!props.closeOnEsc) e.preventDefault() }
</script>

<template>
  <DialogRoot :open="modelValue" @update:open="onOpenChange">
    <DialogPortal>
      <DialogOverlay class="pl-dialog__overlay" />
      <DialogContent
        v-if="!destroyOnClose || modelValue"
        class="pl-dialog" :class="{ 'pl-dialog--fullscreen': fullscreen }"
        :style="!fullscreen ? { width: typeof width === 'number' ? `${width}px` : width } : undefined"
        @pointer-down-outside="onOverlayPointer"
        @interact-outside="onOverlayPointer"
        @escape-key-down="onEscape"
      >
        <header class="pl-dialog__header">
          <div>
            <DialogTitle class="pl-dialog__title"><slot name="title">{{ title }}</slot></DialogTitle>
            <DialogDescription v-if="description || $slots.description" class="pl-dialog__description"><slot name="description">{{ description }}</slot></DialogDescription>
          </div>
          <DialogClose v-if="closable" class="pl-dialog__close" :aria-label="locale.aria.close"><slot name="close">✕</slot></DialogClose>
        </header>
        <div class="pl-dialog__body"><slot /></div>
        <footer v-if="$slots.footer" class="pl-dialog__footer"><slot name="footer" /></footer>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
