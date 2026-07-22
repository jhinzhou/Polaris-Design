<script setup lang="ts">
import { Check, Minus } from '@lucide/vue'
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui'

const props = withDefaults(defineProps<{ modelValue?: boolean; indeterminate?: boolean; disabled?: boolean; readonly?: boolean; label?: string; size?: 'small' | 'medium' | 'large'; name?: string; ariaLabel?: string }>(), { modelValue: false, size: 'medium' })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'change', value: boolean): void }>()
function update(value: boolean | 'indeterminate') {
  if (props.readonly) return
  const next = value === true
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <label class="pl-check-label" :class="[`pl-check-label--${size}`, { 'pl-is-disabled': disabled || readonly }]">
    <CheckboxRoot class="pl-checkbox" :class="`pl-checkbox--${size}`" :model-value="props.indeterminate ? 'indeterminate' : modelValue" :disabled="disabled || readonly" :name="name" :aria-label="ariaLabel" @update:model-value="update">
      <CheckboxIndicator class="pl-checkbox__indicator">
        <Minus v-if="indeterminate" :size="12" :stroke-width="3" />
        <Check v-else :size="12" :stroke-width="3" />
      </CheckboxIndicator>
    </CheckboxRoot>
    <span v-if="label || $slots.default" class="pl-control-label"><slot>{{ label }}</slot></span>
  </label>
</template>
