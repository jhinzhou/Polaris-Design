<script setup lang="ts">
import { ProgressIndicator, ProgressRoot } from 'reka-ui'
import { computed } from 'vue'
const props = withDefaults(defineProps<{ value?: number; max?: number; label?: string; showValue?: boolean; type?: 'line' | 'circle'; status?: 'default' | 'success' | 'warning' | 'danger'; color?: string; strokeWidth?: number; size?: number; striped?: boolean; animated?: boolean; format?: (percent: number) => string }>(), { value: 0, max: 100, type: 'line', status: 'default', strokeWidth: 7, size: 120 })
const percent = computed(() => props.max > 0 ? Math.min(100, Math.max(0, (props.value / props.max) * 100)) : 0)
const text = computed(() => props.format?.(percent.value) ?? `${Math.round(percent.value)}%`)
const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
</script>

<template>
  <div class="pl-progress-wrap" :class="[`pl-progress-wrap--${type}`, `pl-progress-wrap--${status}`]">
    <div v-if="type === 'line' && (label || showValue)" class="pl-progress__meta"><span><slot name="label">{{ label }}</slot></span><span v-if="showValue"><slot name="format" :percent="percent">{{ text }}</slot></span></div>
    <ProgressRoot v-if="type === 'line'" class="pl-progress" :style="{ height: `${strokeWidth}px` }" :model-value="value" :max="max"><ProgressIndicator class="pl-progress__indicator" :class="{ 'pl-progress__indicator--striped': striped, 'pl-progress__indicator--animated': animated }" :style="{ transform: `translateX(-${100 - percent}%)`, backgroundColor: color }" /></ProgressRoot>
    <div v-else class="pl-progress-circle" :style="{ width: `${size}px`, height: `${size}px` }"><svg :width="size" :height="size" aria-hidden="true"><circle class="pl-progress-circle__track" :cx="size / 2" :cy="size / 2" :r="radius" fill="none" :stroke-width="strokeWidth" /><circle class="pl-progress-circle__indicator" :cx="size / 2" :cy="size / 2" :r="radius" fill="none" :stroke="color" :stroke-width="strokeWidth" :stroke-dasharray="circumference" :stroke-dashoffset="circumference * (1 - percent / 100)" /></svg><span v-if="showValue" class="pl-progress-circle__text"><slot name="format" :percent="percent">{{ text }}</slot></span></div>
  </div>
</template>
