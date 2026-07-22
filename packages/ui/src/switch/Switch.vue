<script setup lang="ts">
import { computed } from 'vue'
import { SwitchRoot, SwitchThumb } from 'reka-ui'

type SwitchValue = boolean | string | number
const props = withDefaults(defineProps<{ modelValue?: SwitchValue; activeValue?: SwitchValue; inactiveValue?: SwitchValue; disabled?: boolean; readonly?: boolean; loading?: boolean; label?: string; size?: 'small' | 'medium' | 'large'; checkedText?: string; uncheckedText?: string; checkedColor?: string; uncheckedColor?: string; loadingColor?: string; ariaLabel?: string }>(), { modelValue: false, activeValue: true, inactiveValue: false, size: 'medium' })
const emit = defineEmits<{ (e: 'update:modelValue', value: SwitchValue): void; (e: 'change', value: SwitchValue): void }>()
const checked = computed(() => Object.is(props.modelValue, props.activeValue))
const switchStyle = computed(() => ({ '--pl-switch-checked': props.checkedColor, '--pl-switch-unchecked': props.uncheckedColor, '--pl-switch-loading': props.loadingColor }))
function update(value: boolean) { if (props.readonly || props.loading) return; const next = value ? props.activeValue : props.inactiveValue; emit('update:modelValue', next); emit('change', next) }
</script>

<template>
  <label class="pl-check-label" :class="{ 'pl-is-disabled': disabled || readonly || loading }">
    <SwitchRoot class="pl-switch" :class="`pl-switch--${size}`" :style="switchStyle" :model-value="checked" :disabled="disabled || readonly || loading" :aria-label="ariaLabel" :aria-busy="loading || undefined" @update:model-value="update">
      <SwitchThumb class="pl-switch__thumb" />
      <span v-if="loading" class="pl-switch__spinner" />
    </SwitchRoot>
    <span v-if="checkedText || uncheckedText" class="pl-switch__state-text">{{ checked ? checkedText : uncheckedText }}</span>
    <span v-if="label || $slots.default" class="pl-control-label"><slot>{{ label }}</slot></span>
  </label>
</template>
