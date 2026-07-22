<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  as?: string
  duration?: number
  spread?: string
  angle?: number
  color?: string
  once?: boolean
  reverse?: boolean
  disabled?: boolean
}>(), { as: 'span', duration: 2000, spread: 'calc(3ch + 40px)', angle: 20 })

const classes = computed(() => [
  'pl-shimmer', 'shimmer',
  props.once && 'pl-shimmer--once',
  props.reverse && 'pl-shimmer--reverse',
  props.disabled && 'pl-shimmer--disabled'
])
const style = computed(() => ({
  '--pl-shimmer-duration': `${props.duration}ms`,
  '--pl-shimmer-spread': props.spread,
  '--pl-shimmer-angle': `${props.angle}deg`,
  '--pl-shimmer-color': props.color
}))
</script>

<template><component :is="as" :class="classes" :style="style"><slot /></component></template>
