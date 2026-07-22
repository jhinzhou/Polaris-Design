<script setup lang="ts">
/** 表格上方操作条：左侧标题/统计，右侧操作按钮。 */
</script>

<template>
  <div class="pl-action-bar">
    <div class="pl-action-bar__left"><slot name="left" /></div>
    <div class="pl-action-bar__right"><slot name="right" /><slot /></div>
  </div>
</template>
