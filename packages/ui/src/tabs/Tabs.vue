<script setup lang="ts">
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { useLocale } from '../locale'
export interface TabItem { value: string; label: string; disabled?: boolean }
const props = withDefaults(defineProps<{ modelValue?: string; items: TabItem[]; variant?: 'line' | 'pill'; orientation?: 'horizontal' | 'vertical'; size?: 'small' | 'medium' | 'large'; closable?: boolean; addable?: boolean }>(), { items: () => [], variant: 'line', orientation: 'horizontal', size: 'medium' })
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void; (e: 'change', value: string): void; (e: 'tabClick', value: string, item: TabItem, event: MouseEvent): void; (e: 'close', value: string, item: TabItem, event: MouseEvent): void; (e: 'add', event: MouseEvent): void }>()
const locale = useLocale()
function update(value: string | number) { const next = String(value); emit('update:modelValue', next); emit('change', next) }
</script>

<template>
  <TabsRoot class="pl-tabs" :class="[`pl-tabs--${variant}`, `pl-tabs--${orientation}`, `pl-tabs--${size}`]" :orientation="orientation" :model-value="props.modelValue ?? items[0]?.value" @update:model-value="update">
    <div class="pl-tabs__bar"><TabsList class="pl-tabs__list"><TabsTrigger v-for="item in items" :key="item.value" class="pl-tabs__trigger" :value="item.value" :disabled="item.disabled" @click="emit('tabClick', item.value, item, $event)"><slot name="tab" :item="item">{{ item.label }}</slot><span v-if="closable && !item.disabled" class="pl-tabs__close" role="button" tabindex="0" :aria-label="locale.aria.closeTab" @click.stop="emit('close', item.value, item, $event)">×</span></TabsTrigger></TabsList><slot name="extra" /><button v-if="addable" class="pl-tabs__add" type="button" :aria-label="locale.aria.addTab" @click="emit('add', $event)">+</button></div>
    <TabsContent v-for="item in items" :key="item.value" class="pl-tabs__content" :value="item.value"><slot :name="item.value" :item="item" /></TabsContent>
  </TabsRoot>
</template>
