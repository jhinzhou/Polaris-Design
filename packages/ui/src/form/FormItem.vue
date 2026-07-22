<script setup lang="ts">
defineProps<{
  label?: string
  required?: boolean
  /** 校验错误信息，非空即显示红色提示。 */
  error?: string
  help?: string
  extra?: string
  labelFor?: string
  labelWidth?: string | number
  labelPosition?: 'top' | 'left' | 'right'
  validateStatus?: 'default' | 'success' | 'warning' | 'error' | 'validating'
}>()
</script>

<template>
  <div class="pl-form-item" :class="[validateStatus && `pl-form-item--${validateStatus}`, labelPosition && `pl-form-item--label-${labelPosition}`]">
    <label v-if="label || $slots.label" class="pl-form-item__label" :for="labelFor" :style="labelWidth ? { width: typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth } : undefined">
      <slot name="label">{{ label }}</slot>
      <span v-if="required" class="pl-form-item__required" aria-hidden="true">*</span>
    </label>
    <slot />
    <div v-if="error" class="pl-form-item__error" role="alert">{{ error }}</div>
    <div v-else-if="help || $slots.help" class="pl-form-item__help"><slot name="help">{{ help }}</slot></div>
    <div v-if="extra || $slots.extra" class="pl-form-item__extra"><slot name="extra">{{ extra }}</slot></div>
  </div>
</template>
