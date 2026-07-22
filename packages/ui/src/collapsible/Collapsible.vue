<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui'
const props = withDefaults(defineProps<{ modelValue?: boolean; title?: string; disabled?: boolean }>(), { modelValue: false })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()
</script>
<template><CollapsibleRoot class="pl-collapsible" :open="props.modelValue" :disabled="disabled" @update:open="emit('update:modelValue', $event)"><CollapsibleTrigger class="pl-collapsible__trigger"><slot name="trigger">{{ title }}</slot><ChevronDown :size="16" /></CollapsibleTrigger><CollapsibleContent class="pl-collapsible__content"><slot /></CollapsibleContent></CollapsibleRoot></template>
