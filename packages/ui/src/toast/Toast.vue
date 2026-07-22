<script setup lang="ts">
import { CheckCircle2, CircleAlert, Info, X } from '@lucide/vue'
import { computed, onBeforeUnmount, watch } from 'vue'
import type { Status } from '../types'
import { useLocale } from '../locale'
const props = withDefaults(defineProps<{ modelValue: boolean; title?: string; description?: string; status?: Status; duration?: number; actionText?: string; closable?: boolean; pauseOnHover?: boolean }>(), { status: 'default', duration: 4000, closable: true, pauseOnHover: true })
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'openChange', value: boolean): void; (e: 'action', event: MouseEvent): void; (e: 'close'): void }>()
const locale = useLocale()
const icon = computed(() => ({ success: CheckCircle2, warning: CircleAlert, danger: CircleAlert, info: Info, default: Info })[props.status])
let timer: ReturnType<typeof setTimeout> | undefined
function stopTimer() { if (timer) clearTimeout(timer); timer = undefined }
function startTimer() { stopTimer(); if (props.modelValue && props.duration > 0) timer = setTimeout(close, props.duration) }
function close() { stopTimer(); emit('update:modelValue', false); emit('openChange', false); emit('close') }
watch(() => [props.modelValue, props.duration], ([open]) => { if (open) startTimer(); else stopTimer() }, { immediate: true })
onBeforeUnmount(() => { if (timer) clearTimeout(timer) })
</script>
<template><Transition name="pl-toast"><div v-if="modelValue" class="pl-toast" :class="`pl-toast--${status}`" role="status" aria-live="polite" @mouseenter="pauseOnHover && stopTimer()" @mouseleave="pauseOnHover && startTimer()"><slot name="icon"><component :is="icon" class="pl-toast__icon" :size="19" /></slot><div class="pl-toast__content"><div v-if="title || $slots.title" class="pl-toast__title"><slot name="title">{{ title }}</slot></div><div v-if="description || $slots.default" class="pl-toast__description"><slot>{{ description }}</slot></div></div><slot name="action"><button v-if="actionText" class="pl-toast__action" type="button" @click="emit('action', $event)">{{ actionText }}</button></slot><button v-if="closable" class="pl-icon-button" type="button" :aria-label="locale.aria.close" @click="close"><X :size="16" /></button></div></Transition></template>
