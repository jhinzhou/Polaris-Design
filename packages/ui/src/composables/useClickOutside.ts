import { onBeforeUnmount, onMounted, type Ref } from 'vue'

/** 点击元素外部时触发回调，用于关闭 Select / Dropdown / Popover。 */
export function useClickOutside(target: Ref<HTMLElement | null>, handler: () => void) {
  function onDocClick(e: MouseEvent) {
    const el = target.value
    if (el && !el.contains(e.target as Node)) handler()
  }
  onMounted(() => document.addEventListener('click', onDocClick, true))
  onBeforeUnmount(() => document.removeEventListener('click', onDocClick, true))
}
