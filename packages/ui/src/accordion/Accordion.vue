<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from 'reka-ui'
export interface AccordionItemData { value: string; title: string; content?: string; disabled?: boolean }
withDefaults(defineProps<{ items: AccordionItemData[]; modelValue?: string | string[]; multiple?: boolean; collapsible?: boolean }>(), { items: () => [], collapsible: true })
const emit = defineEmits<{ (e: 'update:modelValue', value: string | string[] | undefined): void; (e: 'change', value: string | string[] | undefined): void }>()
function update(value: string | string[] | undefined) { emit('update:modelValue', value); emit('change', value) }
</script>

<template>
  <AccordionRoot class="pl-accordion" :type="multiple ? 'multiple' : 'single'" :model-value="modelValue" :collapsible="collapsible" @update:model-value="update">
    <AccordionItem v-for="item in items" :key="item.value" class="pl-accordion__item" :value="item.value" :disabled="item.disabled">
      <AccordionHeader class="pl-accordion__header"><AccordionTrigger class="pl-accordion__trigger"><slot name="header" :item="item">{{ item.title }}</slot><slot name="icon" :item="item"><ChevronDown class="pl-accordion__chevron" :size="16" /></slot></AccordionTrigger></AccordionHeader>
      <AccordionContent class="pl-accordion__content"><div class="pl-accordion__content-inner"><slot :name="item.value" :item="item">{{ item.content }}</slot></div></AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
