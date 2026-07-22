<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import type { FormControlProps } from '../types'
import { formControlClasses, formControlStyle } from '../form-control'
import { useLocale } from '../locale'

const props = withDefaults(defineProps<FormControlProps<string> & {
  rows?: number
  minlength?: number
  maxlength?: number
  showCount?: boolean
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
  autosize?: boolean | { minRows?: number; maxRows?: number }
  count?: (value: string) => number
}>(), { modelValue: '', rows: 4, resize: 'vertical', size: 'medium' })
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'input', value: string, event?: Event): void
  (e: 'change', value: string, event?: Event): void
  (e: 'clear', event?: MouseEvent): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
}>()
const textareaRef = ref<HTMLTextAreaElement>()
const locale = useLocale()
const length = computed(() => props.count?.(props.modelValue) ?? Array.from(props.modelValue).length)
function valueOf(event: Event) { return (event.target as HTMLTextAreaElement).value }
function resizeTextarea() {
  if (!props.autosize || !textareaRef.value) return
  const element = textareaRef.value
  const config = typeof props.autosize === 'object' ? props.autosize : {}
  const lineHeight = Number.parseFloat(getComputedStyle(element).lineHeight) || 22
  element.style.height = 'auto'
  const min = (config.minRows ?? props.rows) * lineHeight
  const max = config.maxRows ? config.maxRows * lineHeight : Infinity
  element.style.height = `${Math.min(max, Math.max(min, element.scrollHeight))}px`
}
function onInput(event: Event) {
  const value = valueOf(event)
  emit('update:modelValue', value)
  emit('input', value, event)
  void nextTick(resizeTextarea)
}
function clear(event: MouseEvent) {
  emit('update:modelValue', '')
  emit('input', '')
  emit('change', '')
  emit('clear', event)
  textareaRef.value?.focus()
}
watch(() => props.modelValue, () => void nextTick(resizeTextarea))
onMounted(resizeTextarea)
defineExpose({ focus: () => textareaRef.value?.focus(), blur: () => textareaRef.value?.blur(), select: () => textareaRef.value?.select(), clear, resizeTextarea, textarea: textareaRef })
</script>

<template>
  <div :class="[...formControlClasses('pl-textarea-wrap', props), `pl-field--${size}`, { 'pl-field--error': error, 'pl-field--disabled': disabled || readonly }]" :style="formControlStyle(props)">
    <textarea
      ref="textareaRef" class="pl-textarea" :value="modelValue" :rows="rows" :minlength="minlength" :maxlength="maxlength"
      :placeholder="placeholder" :disabled="disabled" :readonly="readonly" :name="name" :autocomplete="autocomplete"
      :autofocus="autofocus" :aria-label="ariaLabel" :aria-invalid="Boolean(error) || undefined" :style="{ resize: autosize ? 'none' : resize }"
      @input="onInput" @change="emit('change', valueOf($event), $event)" @blur="emit('blur', $event)" @focus="emit('focus', $event)"
    />
    <button v-if="clearable && modelValue && !disabled && !readonly" class="pl-textarea__clear" type="button" :aria-label="locale.aria.clear" @click="clear">×</button>
    <span v-if="showCount" class="pl-textarea__count">{{ length }}<template v-if="maxlength"> / {{ maxlength }}</template></span>
  </div>
</template>
