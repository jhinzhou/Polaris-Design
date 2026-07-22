<script setup lang="ts">
import { computed } from 'vue'
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui'
import { useLocale } from '../locale'

const props = withDefaults(defineProps<{ modelValue?: number | [number, number]; range?: boolean; min?: number; max?: number; step?: number; disabled?: boolean; readonly?: boolean; showValue?: boolean; showTooltip?: boolean; tooltipVisible?: boolean; showMarks?: boolean; vertical?: boolean; marks?: Record<number, string>; formatValue?: (value: number) => string; trackColor?: string; rangeColor?: string; width?: string | number; ariaLabel?: string }>(), { modelValue: 0, min: 0, max: 100, step: 1, showTooltip: true, showMarks: true })
const emit = defineEmits<{ (e: 'update:modelValue', value: number | [number, number]): void; (e: 'input', value: number | [number, number]): void; (e: 'change', value: number | [number, number]): void }>()
const locale = useLocale()
const values = computed(() => Array.isArray(props.modelValue) ? props.modelValue : props.range ? [props.min, props.modelValue] : [props.modelValue])
const display = (value: number) => props.formatValue?.(value) ?? String(value)
function normalize(value: number[]) { return props.range ? [value[0] ?? props.min, value[1] ?? props.max] as [number, number] : value[0] ?? props.min }
function update(value: number[] | undefined) { if (props.readonly) return; const next = normalize(value ?? []); emit('update:modelValue', next); emit('input', next) }
function commit(value: number[]) { if (!props.readonly) emit('change', normalize(value)) }
</script>

<template>
  <div class="pl-slider-wrap" :class="{ 'pl-slider-wrap--vertical': vertical, 'pl-slider-wrap--marks': showMarks && marks }" :style="{ width: width == null ? undefined : typeof width === 'number' ? `${width}px` : width }">
    <SliderRoot class="pl-slider" :class="{ 'pl-slider--vertical': vertical }" :model-value="values" :min="min" :max="max" :step="step" :orientation="vertical ? 'vertical' : 'horizontal'" :disabled="disabled || readonly" @update:model-value="update" @value-commit="commit">
      <SliderTrack class="pl-slider__track" :style="{ backgroundColor: trackColor }"><SliderRange class="pl-slider__range" :style="{ backgroundColor: rangeColor }" /></SliderTrack>
      <SliderThumb v-for="(value, index) in values" :key="index" class="pl-slider__thumb" :aria-label="ariaLabel ? `${ariaLabel} ${index + 1}` : locale.aria.currentValue(value)"><span v-if="showTooltip" class="pl-slider__tooltip" :class="{ 'pl-slider__tooltip--visible': tooltipVisible }">{{ display(value) }}</span></SliderThumb>
      <span v-for="(label, mark) in showMarks ? marks : undefined" :key="mark" class="pl-slider__mark" :style="vertical ? { bottom: `${(Number(mark) - min) / (max - min) * 100}%` } : { left: `${(Number(mark) - min) / (max - min) * 100}%` }">{{ label }}</span>
    </SliderRoot>
    <output v-if="showValue" class="pl-slider__value">{{ values.map(display).join(' – ') }}</output>
  </div>
</template>
