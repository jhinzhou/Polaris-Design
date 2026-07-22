<script setup lang="ts">
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from '@lucide/vue'
import { computed, ref } from 'vue'
import type { Status } from '../types'
import { useLocale } from '../locale'

const props = withDefaults(defineProps<{ title?: string; description?: string; status?: Status; closable?: boolean; showIcon?: boolean; banner?: boolean; center?: boolean; closeText?: string }>(), { status: 'info', showIcon: true })
const emit = defineEmits<{ (e: 'close', event: MouseEvent): void }>()
const locale = useLocale()
const icon = computed(() => ({ success: CheckCircle2, warning: TriangleAlert, danger: AlertCircle, info: Info, default: Info })[props.status])
const visible = ref(true)
function close(event: MouseEvent) { visible.value = false; emit('close', event) }
</script>

<template>
  <div v-if="visible" class="pl-alert" :class="[`pl-alert--${status}`, { 'pl-alert--banner': banner, 'pl-alert--center': center }]" role="alert">
    <slot v-if="showIcon" name="icon"><component :is="icon" class="pl-alert__icon" :size="18" aria-hidden="true" /></slot>
    <div class="pl-alert__content">
      <div v-if="title || $slots.title" class="pl-alert__title"><slot name="title">{{ title }}</slot></div>
      <div v-if="description || $slots.default" class="pl-alert__description"><slot>{{ description }}</slot></div>
    </div>
    <slot name="action" />
    <button v-if="closable" class="pl-alert__close" type="button" :aria-label="locale.aria.close" @click="close"><span v-if="closeText">{{ closeText }}</span><X v-else :size="16" /></button>
  </div>
</template>
