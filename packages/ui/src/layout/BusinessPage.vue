<script setup lang="ts">
/** 业务页外壳：统一页面内边距 / 背景 / 纵向节奏。业务页无需自己写 padding。 */
</script>

<template>
  <div class="pl-business-page">
    <slot name="header" />
    <slot />
  </div>
</template>
