<script setup lang="ts">
import { AvatarFallback, AvatarImage, AvatarRoot } from 'reka-ui'
import type { Size } from '../types'

const props = withDefaults(defineProps<{ src?: string; alt?: string; fallback?: string; size?: Size | number; shape?: 'circle' | 'square'; fit?: 'cover' | 'contain' | 'fill' | 'scale-down' }>(), {
  alt: '', fallback: '?', size: 'medium', shape: 'circle'
})
const emit = defineEmits<{ (e: 'load'): void; (e: 'error'): void }>()
function statusChange(status: string) { if (status === 'loaded') emit('load'); if (status === 'error') emit('error') }
</script>

<template>
  <AvatarRoot class="pl-avatar" :class="[typeof size === 'string' && `pl-avatar--${size}`, `pl-avatar--${shape}`]" :style="typeof size === 'number' ? { width: `${size}px`, height: `${size}px`, fontSize: `${Math.max(10, size * .4)}px` } : undefined">
    <AvatarImage v-if="src" class="pl-avatar__image" :style="{ objectFit: fit }" :src="src" :alt="alt" @loading-status-change="statusChange" />
    <AvatarFallback class="pl-avatar__fallback" :delay-ms="120"><slot name="fallback">{{ fallback }}</slot></AvatarFallback>
  </AvatarRoot>
</template>
