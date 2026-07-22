<script setup lang="ts">
import { ref, watch } from 'vue'
import { TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from 'reka-ui'
const props = withDefaults(defineProps<{ modelValue?: boolean; content?: string; placement?: 'top' | 'right' | 'bottom' | 'left'; /** @deprecated 使用 placement */ side?: 'top' | 'right' | 'bottom' | 'left'; delay?: number; disabled?: boolean }>(), { placement: 'top', delay: 300 })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'openChange', value: boolean): void }>()
const internalOpen = ref(props.modelValue ?? false)
watch(() => props.modelValue, value => { if (value !== undefined) internalOpen.value = value })
function update(value: boolean) { if (props.disabled) return; internalOpen.value = value; emit('update:modelValue', value); emit('openChange', value) }
</script>
<template><TooltipProvider :delay-duration="delay"><TooltipRoot :open="disabled ? false : internalOpen" @update:open="update"><TooltipTrigger as-child :disabled="disabled"><slot /></TooltipTrigger><TooltipPortal><TooltipContent class="pl-tooltip" :side="side ?? placement" :side-offset="6"><slot name="content">{{ content }}</slot></TooltipContent></TooltipPortal></TooltipRoot></TooltipProvider></template>
