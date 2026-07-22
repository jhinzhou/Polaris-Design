<script setup lang="ts">
withDefaults(defineProps<{ loading?: boolean; width?: string; height?: string; circle?: boolean; rows?: number; animated?: boolean }>(), { loading: true, width: '100%', height: '1rem', rows: 1, animated: true })
</script>
<template><div v-if="loading" class="pl-skeleton-group" :class="{ 'pl-skeleton-group--static': !animated }" aria-hidden="true"><slot name="template"><span v-for="row in rows" :key="row" class="pl-skeleton" :class="{ 'pl-skeleton--circle': circle }" :style="{ width: row === rows && rows > 1 ? `min(${width}, 65%)` : width, height }" /></slot></div><slot v-else /></template>
