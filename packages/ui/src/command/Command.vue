<script setup lang="ts">
import { Search } from '@lucide/vue'
import { computed, ref } from 'vue'
export interface CommandItem { value: string; label: string; description?: string; group?: string; icon?: unknown; keywords?: string[]; disabled?: boolean }
const props = withDefaults(defineProps<{ items: CommandItem[]; placeholder?: string; emptyText?: string; ariaLabel?: string }>(), { items: () => [] })
const emit = defineEmits<{ (e: 'select', value: string): void }>()
const query = ref('')
const filtered = computed(() => { const q = query.value.trim().toLowerCase(); return q ? props.items.filter((item) => [item.label, item.description, ...(item.keywords ?? [])].some((text) => text?.toLowerCase().includes(q))) : props.items })
const groups = computed(() => Array.from(new Set(filtered.value.map((item) => item.group ?? ''))))
</script>
<template><div class="pl-command"><div class="pl-command__search"><Search :size="16" /><input v-model="query" :placeholder="placeholder" :aria-label="ariaLabel || placeholder" /></div><div class="pl-command__list"><div v-if="!filtered.length" class="pl-command__empty">{{ emptyText }}</div><section v-for="group in groups" v-else :key="group" class="pl-command__group"><div v-if="group" class="pl-command__heading">{{ group }}</div><button v-for="item in filtered.filter((entry) => (entry.group ?? '') === group)" :key="item.value" class="pl-command__item" type="button" :disabled="item.disabled" @click="emit('select', item.value)"><component :is="item.icon" v-if="item.icon" :size="16" /><span><strong>{{ item.label }}</strong><small v-if="item.description">{{ item.description }}</small></span></button></section></div></div></template>
