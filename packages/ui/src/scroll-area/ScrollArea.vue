<script setup lang="ts">
import { computed, ref } from 'vue'
import { ScrollAreaCorner, ScrollAreaRoot, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from 'reka-ui'

const props = withDefaults(defineProps<{
  width?: string | number
  height?: string | number
  type?: 'auto' | 'always' | 'scroll' | 'hover' | 'glimpse'
  orientation?: 'vertical' | 'horizontal' | 'both'
  scrollHideDelay?: number
  bordered?: boolean
  radius?: 'none' | 'small' | 'medium' | 'large'
}>(), { type: 'hover', orientation: 'vertical', scrollHideDelay: 600, radius: 'medium' })

const root = ref<InstanceType<typeof ScrollAreaRoot>>()
const sizeStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  height: typeof props.height === 'number' ? `${props.height}px` : props.height
}))

defineExpose({
  scrollTop: () => root.value?.scrollTop(),
  scrollTopLeft: () => root.value?.scrollTopLeft(),
  viewport: computed(() => root.value?.viewport)
})
</script>

<template>
  <ScrollAreaRoot
    ref="root"
    class="pl-scroll-area"
    :class="[`pl-scroll-area--radius-${radius}`, { 'pl-scroll-area--bordered': bordered }]"
    :style="sizeStyle"
    :type="type"
    :scroll-hide-delay="scrollHideDelay"
  >
    <ScrollAreaViewport class="pl-scroll-area__viewport"><slot /></ScrollAreaViewport>
    <ScrollAreaScrollbar v-if="orientation !== 'horizontal'" class="pl-scroll-area__scrollbar" orientation="vertical">
      <ScrollAreaThumb class="pl-scroll-area__thumb" />
    </ScrollAreaScrollbar>
    <ScrollAreaScrollbar v-if="orientation !== 'vertical'" class="pl-scroll-area__scrollbar" orientation="horizontal">
      <ScrollAreaThumb class="pl-scroll-area__thumb" />
    </ScrollAreaScrollbar>
    <ScrollAreaCorner class="pl-scroll-area__corner" />
  </ScrollAreaRoot>
</template>
