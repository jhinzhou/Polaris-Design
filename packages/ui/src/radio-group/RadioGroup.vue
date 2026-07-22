<script setup lang="ts" generic="V extends string | number">
import { RadioGroupIndicator, RadioGroupItem, RadioGroupRoot } from 'reka-ui'
import type { SelectOption } from '../types'

const props = withDefaults(defineProps<{ modelValue?: V; options: SelectOption<V>[]; disabled?: boolean; readonly?: boolean; orientation?: 'horizontal' | 'vertical'; size?: 'small' | 'medium' | 'large'; name?: string; type?: 'radio' | 'button'; ariaLabel?: string }>(), { options: () => [], orientation: 'vertical', size: 'medium', type: 'radio' })
const emit = defineEmits<{ (e: 'update:modelValue', value: V): void; (e: 'change', value: V): void }>()
function update(value: V) { if (props.readonly) return; emit('update:modelValue', value); emit('change', value) }
</script>

<template>
  <RadioGroupRoot class="pl-radio-group" :class="[`pl-radio-group--${orientation}`, `pl-radio-group--${size}`, `pl-radio-group--${type}`]" :model-value="props.modelValue" :disabled="disabled || readonly" :name="name" :aria-label="ariaLabel" @update:model-value="(value) => update(value as V)">
    <label v-for="option in options" :key="String(option.value)" class="pl-check-label" :class="{ 'pl-is-disabled': option.disabled || disabled }">
      <RadioGroupItem class="pl-radio" :value="option.value" :disabled="option.disabled">
        <RadioGroupIndicator class="pl-radio__indicator" />
      </RadioGroupItem>
      <span class="pl-control-label"><slot name="option" :option="option" :selected="option.value === modelValue">{{ option.label }}</slot></span>
    </label>
  </RadioGroupRoot>
</template>
