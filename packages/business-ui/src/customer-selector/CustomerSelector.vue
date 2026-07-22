<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { Select } from '@polaris/ui'
import type { SelectOption } from '@polaris/ui'
import { queryCustomers } from '../domain/service'
import type { CustomerId, CustomerSummary } from '../domain/types'

/** 选择系统中的客户，输出 CustomerId。查询/状态过滤已封装，页面不得自行请求客户接口。 */
const props = withDefaults(
  defineProps<{
    modelValue?: CustomerId | null
    status?: 'active' | 'all'
    disabled?: boolean
    readonly?: boolean
    placeholder?: string
    error?: string
  }>(),
  { modelValue: null, status: 'active', placeholder: '请选择客户' }
)

const emit = defineEmits<{
  (e: 'update:modelValue', v: CustomerId | null): void
  (e: 'change', v: CustomerSummary | null): void
}>()

const customers = ref<CustomerSummary[]>([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    customers.value = await queryCustomers({ status: props.status })
  } finally {
    loading.value = false
  }
}
onMounted(load)
watch(() => props.status, load)

const options = computed<SelectOption<CustomerId>[]>(() =>
  customers.value.map((c) => ({ label: `${c.name}（${c.code}）`, value: c.id }))
)

function onUpdate(v: CustomerId | null) {
  emit('update:modelValue', v)
  emit('change', customers.value.find((c) => c.id === v) ?? null)
}
</script>

<template>
  <Select
    :model-value="modelValue"
    :options="options"
    :disabled="disabled"
    :readonly="readonly || loading"
    :placeholder="loading ? '加载中…' : placeholder"
    :error="error"
    @update:model-value="onUpdate"
  />
</template>
