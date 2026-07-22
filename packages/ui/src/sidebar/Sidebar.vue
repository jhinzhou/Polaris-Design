<script setup lang="ts">
import { computed } from 'vue'
import { useSidebar } from './context'
import { useLocale } from '../locale'

const props = withDefaults(defineProps<{
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
  label?: string
}>(), { side: 'left', variant: 'sidebar', collapsible: 'offcanvas' })

const { state, openMobile, isMobile, setOpenMobile } = useSidebar()
const locale = useLocale()
const visible = computed(() => isMobile.value ? openMobile.value : props.collapsible === 'none' || state.value === 'expanded' || props.collapsible === 'icon')
</script>

<template>
  <template v-if="isMobile">
    <Transition name="pl-sidebar-overlay">
      <button v-if="openMobile" class="pl-sidebar__overlay" type="button" :aria-label="locale.aria.closeSidebar" @click="setOpenMobile(false)" />
    </Transition>
    <Transition :name="`pl-sidebar-${side}`">
      <aside v-if="visible" class="pl-sidebar pl-sidebar--mobile" :class="[`pl-sidebar--${side}`, `pl-sidebar--${variant}`]" :aria-label="label" data-mobile="true" :data-side="side" :data-variant="variant">
        <div class="pl-sidebar__inner"><slot /></div>
      </aside>
    </Transition>
  </template>
  <aside v-else-if="visible" class="pl-sidebar" :class="[`pl-sidebar--${side}`, `pl-sidebar--${variant}`, `pl-sidebar--${collapsible}`]" :aria-label="label" :data-state="state" :data-side="side" :data-variant="variant" :data-collapsible="state === 'collapsed' ? collapsible : ''">
    <div class="pl-sidebar__inner"><slot /></div>
  </aside>
</template>
