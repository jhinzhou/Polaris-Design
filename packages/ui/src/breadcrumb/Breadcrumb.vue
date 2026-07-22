<script setup lang="ts">
import { MoreHorizontal } from '@lucide/vue'
import { useLocale } from '../locale'

export interface BreadcrumbItem { label: string; href?: string; disabled?: boolean }
withDefaults(defineProps<{ items: BreadcrumbItem[]; separator?: string }>(), { separator: '/' })
const emit = defineEmits<{ (e: 'click', item: BreadcrumbItem, index: number, event: MouseEvent): void }>()
const locale = useLocale()
</script>

<template>
  <nav :aria-label="locale.aria.breadcrumb">
    <ol class="pl-breadcrumb">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`" class="pl-breadcrumb__item">
        <span v-if="index" class="pl-breadcrumb__separator" aria-hidden="true"><slot name="separator">{{ separator }}</slot></span>
        <MoreHorizontal v-if="item.label === '...'" :size="16" :aria-label="locale.aria.more" />
        <a v-else-if="item.href && index < items.length - 1" class="pl-breadcrumb__link" :href="item.href" :aria-disabled="item.disabled" @click="emit('click', item, index, $event)"><slot name="item" :item="item" :index="index">{{ item.label }}</slot></a>
        <span v-else class="pl-breadcrumb__current" :aria-current="index === items.length - 1 ? 'page' : undefined"><slot name="item" :item="item" :index="index">{{ item.label }}</slot></span>
      </li>
    </ol>
  </nav>
</template>
