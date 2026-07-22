<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FormControlProps } from '../types'
import { formControlClasses, formControlStyle } from '../form-control'
import { useLocale } from '../locale'

const props = withDefaults(
  defineProps<FormControlProps<string> & {
    type?: 'text' | 'password' | 'number' | 'email' | 'search' | 'tel' | 'url'
    minlength?: number
    maxlength?: number
    showCount?: boolean
    showPassword?: boolean
    formatter?: (value: string) => string
    parser?: (value: string) => string
  }>(),
  { type: 'text', modelValue: '', size: 'medium', autocomplete: 'off' }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'input', value: string, event?: Event): void
  (e: 'change', value: string, event?: Event): void
  (e: 'clear', event?: MouseEvent): void
  (e: 'pressEnter', event: KeyboardEvent): void
  (e: 'keydown', event: KeyboardEvent): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
}>()

const inputRef = ref<HTMLInputElement>()
const passwordVisible = ref(false)
const locale = useLocale()
const actualType = computed(() => props.type === 'password' && props.showPassword && passwordVisible.value ? 'text' : props.type)
const displayValue = computed(() => props.formatter && (typeof document === 'undefined' || document.activeElement !== inputRef.value) ? props.formatter(props.modelValue) : props.modelValue)
const fieldClass = computed(() => [
  ...formControlClasses('pl-field', props), `pl-field--${props.size}`,
  props.error && 'pl-field--error',
  (props.disabled || props.readonly) && 'pl-field--disabled'
])

function valueOf(event: Event) {
  const value = (event.target as HTMLInputElement).value
  return props.parser ? props.parser(value) : value
}
function onInput(event: Event) {
  const value = valueOf(event)
  emit('update:modelValue', value)
  emit('input', value, event)
}
function onChange(event: Event) { emit('change', valueOf(event), event) }
function onKeydown(event: KeyboardEvent) {
  emit('keydown', event)
  if (event.key === 'Enter') emit('pressEnter', event)
}
function clear(event?: MouseEvent) {
  emit('update:modelValue', '')
  emit('input', '')
  emit('change', '')
  emit('clear', event)
  inputRef.value?.focus()
}
defineExpose({ focus: () => inputRef.value?.focus(), blur: () => inputRef.value?.blur(), select: () => inputRef.value?.select(), clear, input: inputRef, passwordVisible })
</script>

<template>
  <div :class="fieldClass" :style="formControlStyle(props)">
    <span v-if="$slots.prepend" class="pl-field__addon pl-field__addon--prepend"><slot name="prepend" /></span>
    <span v-if="$slots.prefix" class="pl-field__prefix"><slot name="prefix" /></span>
    <input
      ref="inputRef" class="pl-field__input" :type="actualType" :value="displayValue"
      :placeholder="placeholder" :disabled="disabled" :readonly="readonly" :name="name"
      :autocomplete="autocomplete" :autofocus="autofocus" :aria-label="ariaLabel"
      :aria-invalid="Boolean(error) || undefined" :minlength="minlength" :maxlength="maxlength"
      @input="onInput" @change="onChange" @keydown="onKeydown"
      @blur="emit('blur', $event)" @focus="emit('focus', $event)"
    />
    <span v-if="showCount && maxlength" class="pl-field__count">{{ modelValue.length }} / {{ maxlength }}</span>
    <button v-if="clearable && modelValue && !disabled && !readonly" class="pl-field__action" type="button" :aria-label="locale.aria.clear" @click="clear">×</button>
    <button v-if="type === 'password' && showPassword" class="pl-field__action" type="button" :aria-label="passwordVisible ? locale.aria.hidePassword : locale.aria.showPassword" @click="passwordVisible = !passwordVisible">{{ passwordVisible ? '◉' : '◎' }}</button>
    <span v-if="$slots.suffix" class="pl-field__suffix"><slot name="suffix" /></span>
    <span v-if="$slots.append" class="pl-field__addon pl-field__addon--append"><slot name="append" /></span>
  </div>
</template>
