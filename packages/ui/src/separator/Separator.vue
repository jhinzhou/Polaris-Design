<script setup lang="ts">
withDefaults(defineProps<{ orientation?: 'horizontal' | 'vertical'; decorative?: boolean }>(), { orientation: 'horizontal', decorative: true })
</script>
<template><div class="pl-separator" :class="`pl-separator--${orientation}`" :role="decorative ? 'none' : 'separator'" :aria-orientation="orientation" /></template>
