<script setup lang="ts">
import Loading from '../feedback/Loading.vue'
withDefaults(defineProps<{ title?: string; description?: string; hoverable?: boolean; /** @deprecated 使用 hoverable */ interactive?: boolean; bordered?: boolean; loading?: boolean; size?: 'small' | 'medium' | 'large'; padding?: 'none' | 'small' | 'medium' | 'large' }>(), { bordered: true, size: 'medium', padding: 'medium' })
</script>

<template>
  <section class="pl-card" :class="[{ 'pl-card--interactive': hoverable || interactive, 'pl-card--borderless': !bordered }, `pl-card--${padding}`, `pl-card--size-${size}`]">
    <div v-if="$slots.cover" class="pl-card__cover"><slot name="cover" /></div>
    <header v-if="title || description || $slots.header" class="pl-card__header">
      <slot name="header">
        <h3 v-if="title" class="pl-card__title">{{ title }}</h3>
        <p v-if="description" class="pl-card__description">{{ description }}</p>
      </slot>
    </header>
    <div class="pl-card__content"><slot v-if="!loading" /><slot v-else name="loading"><Loading /></slot></div>
    <footer v-if="$slots.footer" class="pl-card__footer"><slot name="footer" /></footer>
    <div v-if="$slots.actions" class="pl-card__actions"><slot name="actions" /></div>
  </section>
</template>
