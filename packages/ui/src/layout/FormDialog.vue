<script setup lang="ts">
import Dialog from '../dialog/Dialog.vue'
import Button from '../button/Button.vue'
import { useLocale } from '../locale'

/** 表单弹窗：Dialog + 标准「取消/确定」页脚，封装 confirm loading。 */
defineProps<{
    modelValue: boolean
    title?: string
    confirmText?: string
    cancelText?: string
    confirmLoading?: boolean
  }>()
const locale = useLocale()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

function cancel() {
  emit('update:modelValue', false)
  emit('cancel')
}
</script>

<template>
  <Dialog
    :model-value="modelValue"
    :title="title"
    @update:model-value="(v) => emit('update:modelValue', v)"
  >
    <slot />
    <template #footer>
      <Button variant="secondary" @click="cancel">{{ cancelText ?? locale.common.cancel }}</Button>
      <Button :loading="confirmLoading" @click="emit('confirm')">{{ confirmText ?? locale.common.confirm }}</Button>
    </template>
  </Dialog>
</template>
