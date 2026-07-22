<script setup lang="ts">
withDefaults(defineProps<{ description?: string; image?: string; imageSize?: number | string }>(), { imageSize: 72 })
</script>

<template>
  <div class="pl-empty">
    <div class="pl-empty__icon" :style="{ width: typeof imageSize === 'number' ? `${imageSize}px` : imageSize, height: typeof imageSize === 'number' ? `${imageSize}px` : imageSize }" aria-hidden="true"><slot name="image"><img v-if="image" :src="image" alt="" /><span v-else>📭</span></slot></div>
    <div v-if="description || $slots.description" class="pl-empty__desc"><slot name="description">{{ description }}</slot></div>
    <slot name="action" />
  </div>
</template>
