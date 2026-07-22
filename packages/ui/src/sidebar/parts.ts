import { defineComponent, h } from 'vue'
import { Menu, PanelLeftClose, PanelLeftOpen } from '@lucide/vue'
import { useSidebar } from './context'
import { useLocale } from '../locale'

function part(name: string, className: string, tag = 'div') {
  return defineComponent({
    name,
    props: { as: { type: String, default: tag } },
    setup(props, { slots, attrs }) {
      return () => h(props.as, { ...attrs, class: [className, attrs.class] }, slots.default?.())
    }
  })
}

export const SidebarInset = part('SidebarInset', 'pl-sidebar-inset', 'main')
export const SidebarHeader = part('SidebarHeader', 'pl-sidebar__header')
export const SidebarFooter = part('SidebarFooter', 'pl-sidebar__footer')
export const SidebarContent = part('SidebarContent', 'pl-sidebar__content')
export const SidebarGroup = part('SidebarGroup', 'pl-sidebar__group', 'section')
export const SidebarGroupLabel = part('SidebarGroupLabel', 'pl-sidebar__group-label')
export const SidebarGroupContent = part('SidebarGroupContent', 'pl-sidebar__group-content')
export const SidebarMenu = part('SidebarMenu', 'pl-sidebar-menu', 'ul')
export const SidebarMenuItem = part('SidebarMenuItem', 'pl-sidebar-menu__item', 'li')
export const SidebarMenuBadge = part('SidebarMenuBadge', 'pl-sidebar-menu__badge', 'span')
export const SidebarMenuAction = part('SidebarMenuAction', 'pl-sidebar-menu__action', 'button')
export const SidebarMenuSub = part('SidebarMenuSub', 'pl-sidebar-menu__sub', 'ul')
export const SidebarMenuSubItem = part('SidebarMenuSubItem', 'pl-sidebar-menu__sub-item', 'li')
export const SidebarSeparator = part('SidebarSeparator', 'pl-sidebar__separator')

export const SidebarMenuButton = defineComponent({
  name: 'SidebarMenuButton',
  props: {
    as: { type: String, default: 'button' },
    active: Boolean,
    disabled: Boolean,
    size: { type: String as () => 'small' | 'medium' | 'large', default: 'medium' },
    tooltip: String
  },
  setup(props, { slots, attrs }) {
    const { state } = useSidebar()
    return () => h(props.as, {
      ...attrs,
      class: ['pl-sidebar-menu__button', `pl-sidebar-menu__button--${props.size}`, attrs.class],
      disabled: props.as === 'button' ? props.disabled : undefined,
      'aria-current': props.active ? 'page' : undefined,
      'aria-disabled': props.disabled || undefined,
      'data-active': props.active || undefined,
      title: state.value === 'collapsed' ? props.tooltip : undefined
    }, slots.default?.())
  }
})

export const SidebarMenuSubButton = defineComponent({
  name: 'SidebarMenuSubButton',
  props: { as: { type: String, default: 'button' }, active: Boolean },
  setup(props, { slots, attrs }) {
    return () => h(props.as, { ...attrs, class: ['pl-sidebar-menu__sub-button', attrs.class], 'aria-current': props.active ? 'page' : undefined }, slots.default?.())
  }
})

export const SidebarTrigger = defineComponent({
  name: 'SidebarTrigger',
  props: { label: String },
  setup(props, { attrs }) {
    const { isMobile, state, toggleSidebar } = useSidebar()
    const locale = useLocale()
    return () => h('button', { ...attrs, type: 'button', class: ['pl-sidebar-trigger', attrs.class], 'aria-label': props.label ?? locale.value.aria.toggleSidebar, onClick: toggleSidebar }, [
      isMobile.value ? h(Menu, { size: 18 }) : state.value === 'expanded' ? h(PanelLeftClose, { size: 18 }) : h(PanelLeftOpen, { size: 18 })
    ])
  }
})

export const SidebarRail = defineComponent({
  name: 'SidebarRail',
  props: { label: String },
  setup(props) {
    const { toggleSidebar } = useSidebar()
    const locale = useLocale()
    return () => h('button', { type: 'button', class: 'pl-sidebar__rail', 'aria-label': props.label ?? locale.value.aria.toggleSidebar, tabindex: -1, onClick: toggleSidebar })
  }
})

export const SidebarInput = defineComponent({
  name: 'SidebarInput',
  props: { modelValue: String, placeholder: String, ariaLabel: String },
  emits: ['update:modelValue'],
  setup(props, { emit, attrs }) {
    return () => h('input', { ...attrs, class: ['pl-sidebar__input', attrs.class], value: props.modelValue, placeholder: props.placeholder, 'aria-label': props.ariaLabel, onInput: (event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value) })
  }
})
