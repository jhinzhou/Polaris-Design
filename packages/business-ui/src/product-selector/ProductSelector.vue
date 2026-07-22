<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Select } from '@polaris/ui'
import type { SelectOption } from '@polaris/ui'
import { queryProducts } from '../domain/service'
import type { ProductId, ProductSummary } from '../domain/types'

/** 选择产品，输出 ProductId。产品数据由组件内部加载。 */
withDefaults(
  defineProps<{
    modelValue?: ProductId | null
    disabled?: boolean
    readonly?: boolean
    placeholder?: string
    error?: string
  }>(),
  { modelValue: null, placeholder: '请选择产品' }
)

const emit = defineEmits<{
  (e: 'update:modelValue', v: ProductId | null): void
  (e: 'change', v: ProductSummary | null): void
}>()

const products = ref<ProductSummary[]>([])
onMounted(async () => (products.value = await queryProducts()))

const options = computed<SelectOption<ProductId>[]>(() =>
  products.value.map((p) => ({ label: `${p.name}（${p.model}）`, value: p.id }))
)

function onUpdate(v: ProductId | null) {
  emit('update:modelValue', v)
  emit('change', products.value.find((p) => p.id === v) ?? null)
}
</script>

<template>
  <Select
    :model-value="modelValue"
    :options="options"
    :disabled="disabled"
    :readonly="readonly"
    :placeholder="placeholder"
    :error="error"
    @update:model-value="onUpdate"
  />
</template>
