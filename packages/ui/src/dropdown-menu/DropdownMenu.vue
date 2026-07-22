<script setup lang="ts">
import { Check, ChevronRight } from '@lucide/vue'
import { ref, watch } from 'vue'
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRoot, DropdownMenuSeparator, DropdownMenuTrigger } from 'reka-ui'
export interface DropdownMenuItemData { key: string; label?: string; icon?: unknown; disabled?: boolean; danger?: boolean; separator?: boolean; selected?: boolean; shortcut?: string }
const props = withDefaults(defineProps<{ modelValue?: boolean; items: DropdownMenuItemData[]; label?: string; align?: 'start' | 'center' | 'end'; placement?: 'top' | 'right' | 'bottom' | 'left'; disabled?: boolean }>(), { items: () => [], align: 'end', placement: 'bottom' })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'openChange', value: boolean): void; (e: 'select', key: string, item: DropdownMenuItemData): void }>()
const internalOpen = ref(props.modelValue ?? false)
watch(() => props.modelValue, value => { if (value !== undefined) internalOpen.value = value })
function update(value: boolean) { if (props.disabled) return; internalOpen.value = value; emit('update:modelValue', value); emit('openChange', value) }
</script>
<template><DropdownMenuRoot :open="internalOpen" @update:open="update"><DropdownMenuTrigger as-child :disabled="disabled"><slot name="trigger" /></DropdownMenuTrigger><DropdownMenuPortal><DropdownMenuContent class="pl-dropdown" :align="align" :side="placement" :side-offset="6"><DropdownMenuLabel v-if="label || $slots.label" class="pl-dropdown__label"><slot name="label">{{ label }}</slot></DropdownMenuLabel><template v-for="item in items" :key="item.key"><DropdownMenuSeparator v-if="item.separator" class="pl-dropdown__separator" /><DropdownMenuItem v-else class="pl-dropdown__item" :class="{ 'pl-dropdown__item--danger': item.danger }" :disabled="item.disabled" @select="emit('select', item.key, item)"><slot name="item" :item="item"><Check v-if="item.selected" :size="14" /><component :is="item.icon" v-else-if="item.icon" :size="14" /><span>{{ item.label }}</span><span v-if="item.shortcut" class="pl-dropdown__shortcut">{{ item.shortcut }}</span><ChevronRight v-if="$slots[item.key]" :size="14" /></slot></DropdownMenuItem></template></DropdownMenuContent></DropdownMenuPortal></DropdownMenuRoot></template>
