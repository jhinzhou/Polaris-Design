<script setup lang="ts">
import { ref, watch } from 'vue'
import { FormDialog } from '@polaris/ui'

const props = defineProps<{ modelValue: boolean; json: string; error: string }>()
const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'import', raw: string): void
}>()

const draft = ref(props.json)
watch(() => props.json, (v) => (draft.value = v))
watch(() => props.modelValue, (v) => v && (draft.value = props.json))
</script>

<template>
  <FormDialog
    :model-value="modelValue"
    title="导入 / 导出主题 JSON"
    confirm-text="导入"
    @update:model-value="(v) => emit('update:modelValue', v)"
    @confirm="emit('import', draft)"
  >
    <p style="margin-top: 0; color: var(--polaris-color-text-secondary); font-size: var(--polaris-font-size-sm)">
      编辑后点「导入」应用；非法主题会被 Schema 拦截。
    </p>
    <textarea
      v-model="draft"
      spellcheck="false"
      style="width: 100%; height: 300px; font-family: monospace; font-size: 12px; border: 1px solid var(--polaris-color-border); border-radius: var(--polaris-radius-md); padding: var(--polaris-spacing-sm); background: var(--polaris-color-background); color: var(--polaris-color-text-primary)"
    />
    <div v-if="error" style="color: var(--polaris-color-danger); font-size: var(--polaris-font-size-sm); margin-top: var(--polaris-spacing-xs)">
      {{ error }}
    </div>
  </FormDialog>
</template>
