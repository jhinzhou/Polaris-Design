<script setup lang="ts">
defineProps<{ title?: string; subtitle?: string }>()
</script>

<template>
  <header class="pl-page-header">
    <div class="pl-page-header__titles">
      <div class="pl-page-header__title"><slot name="title">{{ title }}</slot></div>
      <div v-if="subtitle || $slots.subtitle" class="pl-page-header__subtitle">
        <slot name="subtitle">{{ subtitle }}</slot>
      </div>
    </div>
    <div class="pl-page-header__extra"><slot name="extra" /></div>
  </header>
</template>
