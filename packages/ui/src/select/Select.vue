<script setup lang="ts" generic="V extends string | number">
import { computed, ref } from 'vue'
import {
  SelectRoot, SelectTrigger, SelectValue, SelectPortal, SelectContent,
  SelectViewport, SelectItem, SelectItemText, SelectItemIndicator
} from 'reka-ui'
import type { FormControlProps, SelectOption } from '../types'
import { formControlClasses, formControlStyle } from '../form-control'
import { useLocale } from '../locale'

/**
 * 底层由 Reka（shadcn-vue 的无样式原语）驱动：焦点管理、键盘导航、typeahead、
 * Portal 与浮层定位全部由 Reka 负责。外观只用 var(--polaris-*) 令牌。
 * 对外 Props / Events 契约与旧实现完全一致，页面无需改动。
 */
const props = withDefaults(
  defineProps<FormControlProps<V | null> & {
    options: SelectOption<V>[]
    searchable?: boolean
    emptyText?: string
    searchPlaceholder?: string
    loadingText?: string
    loadingAriaLabel?: string
    clearAriaLabel?: string
    filterOption?: (query: string, option: SelectOption<V>) => boolean
  }>(),
  { modelValue: null, options: () => [], size: 'medium' }
)

const emit = defineEmits<{
  (e: 'update:modelValue', v: V | null): void
  (e: 'change', v: V | null): void
  (e: 'clear', event: MouseEvent): void
  (e: 'search', query: string): void
  (e: 'openChange', open: boolean): void
  (e: 'blur', event?: FocusEvent): void
  (e: 'focus', event?: FocusEvent): void
}>()

const query = ref('')
const locale = useLocale()

const selectedLabel = computed(
  () => props.options.find((o) => o.value === props.modelValue)?.label ?? ''
)
const filteredOptions = computed(() => {
  if (!props.searchable || !query.value) return props.options
  const matcher = props.filterOption ?? ((value: string, option: SelectOption<V>) => option.label.toLowerCase().includes(value.toLowerCase()))
  return props.options.filter((option) => matcher(query.value, option))
})

function onModelUpdate(v: V | null) {
  emit('update:modelValue', v)
  emit('change', v)
}
function onOpenChange(open: boolean) {
  if (open) emit('focus')
  else { emit('blur'); query.value = '' }
  emit('openChange', open)
}
function clear(event: MouseEvent) {
  event.preventDefault()
  event.stopPropagation()
  onModelUpdate(null)
  emit('clear', event)
}
function search(event: Event) {
  query.value = (event.target as HTMLInputElement).value
  emit('search', query.value)
}
</script>

<template>
  <SelectRoot
    :model-value="modelValue ?? undefined"
    :disabled="disabled || readonly"
    @update:model-value="(v) => onModelUpdate((v ?? null) as V | null)"
    @update:open="onOpenChange"
  >
    <SelectTrigger
      :class="[...formControlClasses('pl-field pl-select__trigger', props), `pl-field--${size}`, { 'pl-field--error': error, 'pl-field--disabled': disabled || readonly }]"
      :style="formControlStyle(props)"
    >
      <span v-if="$slots.prefix" class="pl-field__prefix"><slot name="prefix" /></span>
      <SelectValue class="pl-select__value" :class="{ 'pl-select__value--placeholder': !selectedLabel }">
        {{ selectedLabel || placeholder }}
      </SelectValue>
      <span v-if="loading" class="pl-field__spinner" :aria-label="loadingAriaLabel || loadingText || locale.common.loading" />
      <span v-else-if="clearable && modelValue != null && !disabled && !readonly" class="pl-field__action" role="button" tabindex="0" :aria-label="clearAriaLabel || locale.aria.clear" @pointerdown.stop.prevent @click.stop="clear">×</span>
      <span v-if="$slots.suffix" class="pl-field__suffix"><slot name="suffix" /></span>
      <span class="pl-select__arrow" aria-hidden="true">▾</span>
    </SelectTrigger>
    <SelectPortal>
      <SelectContent class="pl-select__menu" position="popper" :side-offset="4">
        <SelectViewport>
          <div v-if="searchable" class="pl-select__search"><input :value="query" type="search" :placeholder="searchPlaceholder" :aria-label="searchPlaceholder" @keydown.stop @input="search" /></div>
          <div v-if="loading" class="pl-select__state"><slot name="loading">{{ loadingText || locale.common.loading }}</slot></div>
          <SelectItem
            v-for="opt in loading ? [] : filteredOptions"
            :key="String(opt.value)"
            class="pl-select__option"
            :class="{
              'pl-select__option--selected': opt.value === modelValue,
              'pl-select__option--disabled': opt.disabled
            }"
            :value="opt.value"
            :disabled="opt.disabled"
          >
            <SelectItemText><slot name="option" :option="opt">{{ opt.label }}</slot></SelectItemText>
            <SelectItemIndicator class="pl-select__check">✓</SelectItemIndicator>
          </SelectItem>
          <div v-if="!loading && !filteredOptions.length" class="pl-select__state"><slot name="empty">{{ emptyText || locale.common.empty }}</slot></div>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
