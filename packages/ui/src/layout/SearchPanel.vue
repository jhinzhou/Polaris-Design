<script setup lang="ts">
/** 查询区容器。业务组件（CustomerSelector 等）作为 default slot 填入自适应网格。 */
const emit = defineEmits<{ (e: 'search'): void; (e: 'reset'): void }>()
</script>

<template>
  <section class="pl-panel pl-search-panel">
    <div class="pl-search-panel__grid"><slot /></div>
    <div v-if="$slots.actions" class="pl-search-panel__actions">
      <slot name="actions" :search="() => emit('search')" :reset="() => emit('reset')" />
    </div>
  </section>
</template>
