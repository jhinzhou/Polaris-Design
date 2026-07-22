<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { sidebarKey } from './context'

const props = withDefaults(defineProps<{
  open?: boolean
  defaultOpen?: boolean
  storageKey?: string
  keyboardShortcut?: string
  width?: string | number
  collapsedWidth?: string | number
  breakpoint?: number
}>(), {
  open: undefined,
  defaultOpen: true,
  storageKey: 'polaris-sidebar-open',
  keyboardShortcut: 'b',
  width: 272,
  collapsedWidth: 64,
  breakpoint: 768
})

const emit = defineEmits<{
  (event: 'update:open', value: boolean): void
  (event: 'openChange', value: boolean): void
}>()
const internalOpen = ref(props.defaultOpen)
const openMobile = ref(false)
const isMobile = ref(false)
let media: MediaQueryList | undefined

const open = computed(() => props.open ?? internalOpen.value)
const state = computed(() => open.value ? 'expanded' as const : 'collapsed' as const)
const cssSize = (value: string | number) => typeof value === 'number' ? `${value}px` : value
const style = computed(() => ({ '--pl-sidebar-width': cssSize(props.width), '--pl-sidebar-collapsed-width': cssSize(props.collapsedWidth) }))

function setOpen(value: boolean) {
  if (props.open === undefined) internalOpen.value = value
  emit('update:open', value)
  emit('openChange', value)
  if (typeof localStorage !== 'undefined' && props.storageKey) localStorage.setItem(props.storageKey, String(value))
}
function setOpenMobile(value: boolean) { openMobile.value = value }
function toggleSidebar() { isMobile.value ? setOpenMobile(!openMobile.value) : setOpen(!open.value) }
function onShortcut(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === props.keyboardShortcut.toLowerCase()) {
    event.preventDefault()
    toggleSidebar()
  }
}
function syncMedia(event: MediaQueryListEvent | MediaQueryList) {
  isMobile.value = event.matches
  if (!event.matches) openMobile.value = false
}

onMounted(() => {
  if (props.open === undefined && props.storageKey) {
    const stored = localStorage.getItem(props.storageKey)
    if (stored === 'true' || stored === 'false') internalOpen.value = stored === 'true'
  }
  media = window.matchMedia(`(max-width: ${props.breakpoint - 1}px)`)
  syncMedia(media)
  media.addEventListener('change', syncMedia)
  window.addEventListener('keydown', onShortcut)
})
onBeforeUnmount(() => {
  media?.removeEventListener('change', syncMedia)
  window.removeEventListener('keydown', onShortcut)
})
watch(() => props.breakpoint, () => {
  media?.removeEventListener('change', syncMedia)
  media = window.matchMedia(`(max-width: ${props.breakpoint - 1}px)`)
  syncMedia(media)
  media.addEventListener('change', syncMedia)
})

provide(sidebarKey, { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar })
</script>

<template><div class="pl-sidebar-provider" :style="style" :data-sidebar-state="state"><slot /></div></template>
