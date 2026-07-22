import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface SidebarContextValue {
  state: Readonly<Ref<'expanded' | 'collapsed'>>
  open: Readonly<Ref<boolean>>
  setOpen: (value: boolean) => void
  openMobile: Readonly<Ref<boolean>>
  setOpenMobile: (value: boolean) => void
  isMobile: Readonly<Ref<boolean>>
  toggleSidebar: () => void
}

export const sidebarKey: InjectionKey<SidebarContextValue> = Symbol('polaris-sidebar')

export function useSidebar() {
  const context = inject(sidebarKey)
  if (!context) throw new Error('useSidebar must be used within SidebarProvider.')
  return context
}
