<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../locale'
const props = withDefaults(defineProps<{ modelValue: number; total: number; pageSize?: number; pageSizeOptions?: number[]; disabled?: boolean; size?: 'small' | 'medium' | 'large'; simple?: boolean; showTotal?: boolean; showJumper?: boolean; showPageSize?: boolean; hideOnSinglePage?: boolean; ariaLabel?: string; totalText?: string; pageSizeText?: string; jumperText?: string; pageUnit?: string; prevAriaLabel?: string; nextAriaLabel?: string }>(), { pageSize: 10, pageSizeOptions: () => [10, 20, 50, 100], size: 'medium' })
const emit = defineEmits<{ (e: 'update:modelValue', page: number): void; (e: 'update:pageSize', size: number): void; (e: 'change', page: number, pageSize: number): void; (e: 'pageSizeChange', size: number): void }>()
const locale = useLocale()
const jumper = ref(String(props.modelValue))
watch(() => props.modelValue, value => jumper.value = String(value))
const pageCount = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
const pages = computed<(number | '...')[]>(() => {
  const count = pageCount.value
  const current = Math.min(count, Math.max(1, props.modelValue))
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  if (current <= 4) return [1, 2, 3, 4, 5, '...', count]
  if (current >= count - 3) return [1, '...', count - 4, count - 3, count - 2, count - 1, count]
  return [1, '...', current - 1, current, current + 1, '...', count]
})
function go(page: number) { const next = Math.min(pageCount.value, Math.max(1, page)); if (props.disabled || next === props.modelValue) return; emit('update:modelValue', next); emit('change', next, props.pageSize) }
function updatePageSize(event: Event) { const size = Number((event.target as HTMLSelectElement).value); emit('update:pageSize', size); emit('pageSizeChange', size); emit('update:modelValue', 1); emit('change', 1, size) }
function jump() { go(Number(jumper.value)) }
function interpolate(template: string | undefined, values: Record<string, string | number>) { return template?.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? '')) }
</script>

<template>
  <nav v-if="!hideOnSinglePage || pageCount > 1" class="pl-pagination" :class="[`pl-pagination--${size}`, { 'pl-is-disabled': disabled }]" :aria-label="ariaLabel ?? locale.pagination.label">
    <span v-if="showTotal" class="pl-pagination__total"><slot name="total" :total="total">{{ totalText ? interpolate(totalText, { total }) : locale.pagination.total(total) }}</slot></span>
    <select v-if="showPageSize" class="pl-pagination__size" :value="pageSize" :disabled="disabled" :aria-label="pageSizeText ?? locale.pagination.pageSize(pageSize)" @change="updatePageSize"><option v-for="option in pageSizeOptions" :key="option" :value="option">{{ pageSizeText ? interpolate(pageSizeText, { size: option }) : locale.pagination.pageSize(option) }}</option></select>
    <button class="pl-pagination__item" type="button" :disabled="disabled || modelValue <= 1" :aria-label="prevAriaLabel ?? locale.pagination.previous" @click="go(modelValue - 1)"><slot name="prev">‹</slot></button>
    <template v-if="simple"><span class="pl-pagination__simple">{{ modelValue }} / {{ pageCount }}</span></template>
    <template v-else v-for="(page, index) in pages" :key="index"><span v-if="page === '...'" class="pl-pagination__ellipsis">…</span><button v-else class="pl-pagination__item" :class="{ 'pl-pagination__item--active': page === modelValue }" type="button" :disabled="disabled" :aria-current="page === modelValue ? 'page' : undefined" @click="go(page)">{{ page }}</button></template>
    <button class="pl-pagination__item" type="button" :disabled="disabled || modelValue >= pageCount" :aria-label="nextAriaLabel ?? locale.pagination.next" @click="go(modelValue + 1)"><slot name="next">›</slot></button>
    <label v-if="showJumper" class="pl-pagination__jumper">{{ jumperText ?? locale.pagination.jumper }} <input v-model="jumper" type="number" min="1" :max="pageCount" :disabled="disabled" @keydown.enter="jump" @blur="jump" /> {{ pageUnit ?? locale.pagination.page }}</label>
  </nav>
</template>
