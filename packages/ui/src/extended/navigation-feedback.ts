import { computed, defineComponent, h, ref, type PropType, type VNode } from 'vue'
import { useLocale } from '../locale'

export interface AnchorItem { title: string; href: string; children?: AnchorItem[] }
export const Anchor = defineComponent({
  name: 'Anchor', props: {
    items: { type: Array as PropType<AnchorItem[]>, default: () => [] },
    offset: { type: Number, default: 12 },
    direction: { type: String as PropType<'vertical' | 'horizontal'>, default: 'vertical' },
    container: Function as PropType<() => HTMLElement | Window | null | undefined>,
    behavior: { type: String as PropType<ScrollBehavior>, default: 'smooth' }
  }, emits: ['change'],
  setup(props, { emit }) {
    const locale = useLocale()
    const active = ref(props.items[0]?.href ?? '')
    const go = (item: AnchorItem, event: MouseEvent) => {
      event.preventDefault()
      const host = props.container?.()
      const selector = item.href.startsWith('#') ? item.href : `#${item.href}`
      if (host instanceof HTMLElement) {
        const target = host.querySelector<HTMLElement>(selector)
        if (target) host.scrollTo({ top: Math.max(0, target.offsetTop - props.offset), behavior: props.behavior })
      } else {
        const target = document.querySelector<HTMLElement>(selector)
        if (target) window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - props.offset), behavior: props.behavior })
      }
      active.value = item.href
      emit('change', item.href, item)
    }
    const render = (items: AnchorItem[]): VNode => h('ul', items.map(item => h('li', [
      h('a', { href: item.href, class: { active: active.value === item.href }, 'aria-current': active.value === item.href ? 'location' : undefined, onClick: (event: MouseEvent) => go(item, event) }, item.title),
      item.children?.length ? render(item.children) : null
    ])))
    return () => h('nav', { class: ['pl-anchor', `pl-anchor--${props.direction}`], 'aria-label': locale.value.aria.inPageNavigation }, render(props.items))
  }
})

export const Grid = defineComponent({
  name: 'Grid', props: { columns: { type: Number, default: 12 }, gap: { type: [Number, String], default: 16 }, minItemWidth: [Number, String], align: { type: String as PropType<'start' | 'center' | 'end' | 'stretch'>, default: 'stretch' } },
  setup(props, { slots }) { const template = computed(() => props.minItemWidth ? `repeat(auto-fit, minmax(${typeof props.minItemWidth === 'number' ? `${props.minItemWidth}px` : props.minItemWidth}, 1fr))` : `repeat(${props.columns}, minmax(0, 1fr))`); return () => h('div', { class: 'pl-grid', style: { gridTemplateColumns: template.value, gap: typeof props.gap === 'number' ? `${props.gap}px` : props.gap, alignItems: props.align } }, slots.default?.()) }
})

export interface MenuItem { key: string; label: string; disabled?: boolean; children?: MenuItem[] }
export const Menu = defineComponent({
  name: 'Menu', props: { modelValue: { type: String, default: '' }, items: { type: Array as PropType<MenuItem[]>, default: () => [] }, mode: { type: String as PropType<'vertical' | 'horizontal'>, default: 'vertical' }, collapsed: Boolean }, emits: ['update:modelValue', 'select'],
  setup(props, { emit }) { const render = (items: MenuItem[]): VNode[] => items.map(item => h('li', [h('button', { type: 'button', class: { active: item.key === props.modelValue }, disabled: item.disabled, title: props.collapsed ? item.label : undefined, onClick: () => { emit('update:modelValue', item.key); emit('select', item.key) } }, props.collapsed ? item.label.slice(0, 1) : item.label), item.children?.length && !props.collapsed ? h('ul', render(item.children)) : null])); return () => h('nav', { class: ['pl-menu', `pl-menu--${props.mode}`, { 'pl-menu--collapsed': props.collapsed }] }, h('ul', render(props.items))) }
})

export const Notification = defineComponent({
  name: 'Notification', props: { modelValue: { type: Boolean, default: true }, title: String, description: String, status: { type: String as PropType<'info' | 'success' | 'warning' | 'danger'>, default: 'info' }, closable: { type: Boolean, default: true }, placement: { type: String as PropType<'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'>, default: 'top-right' } }, emits: ['update:modelValue', 'openChange', 'close'],
  setup(props, { slots, emit }) { const locale = useLocale(); const close = () => { emit('update:modelValue', false); emit('openChange', false); emit('close') }; return () => props.modelValue ? h('aside', { class: ['pl-notification', `pl-notification--${props.status}`, `pl-notification--${props.placement}`], role: 'status' }, [slots.icon?.() ?? h('i'), h('div', [h('strong', slots.title?.() ?? props.title), h('p', slots.default?.() ?? props.description), slots.action?.()]), props.closable ? h('button', { type: 'button', 'aria-label': locale.value.aria.closeNotification, onClick: close }, '×') : null]) : null }
})

export const Popconfirm = defineComponent({
  name: 'Popconfirm', props: { modelValue: { type: Boolean, default: undefined }, title: String, description: String, okText: String, cancelText: String, processingText: String, disabled: Boolean, danger: Boolean, loading: Boolean, placement: { type: String as PropType<'top' | 'right' | 'bottom' | 'left'>, default: 'bottom' } }, emits: ['update:modelValue', 'openChange', 'confirm', 'cancel'],
  setup(props, { slots, emit }) { const locale = useLocale(); const internalOpen = ref(false); const open = computed(() => props.modelValue ?? internalOpen.value); const update = (value: boolean) => { internalOpen.value = value; emit('update:modelValue', value); emit('openChange', value) }; return () => h('span', { class: ['pl-popconfirm', `pl-popconfirm--${props.placement}`] }, [h('span', { onClick: () => { if (!props.disabled) update(!open.value) } }, slots.trigger?.()), open.value ? h('div', { class: 'pl-popconfirm__panel', role: 'alertdialog' }, [slots.icon?.(), (slots.title || props.title) ? h('strong', slots.title?.() ?? props.title) : null, props.description || slots.description ? h('p', slots.description?.() ?? props.description) : null, h('footer', [h('button', { type: 'button', disabled: props.loading, onClick: (event: MouseEvent) => { update(false); emit('cancel', event) } }, slots.cancel?.() ?? props.cancelText ?? locale.value.common.cancel), h('button', { type: 'button', class: { danger: props.danger }, disabled: props.loading, onClick: (event: MouseEvent) => { emit('confirm', event); if (!props.loading) update(false) } }, props.loading ? (slots.processing?.() ?? props.processingText ?? locale.value.common.loading) : (slots.ok?.() ?? props.okText ?? locale.value.common.confirm))])]) : null]) }
})

export const Result = defineComponent({
  name: 'Result', props: { status: { type: String as PropType<'success' | 'warning' | 'error' | 'info' | '404' | '500'>, default: 'info' }, title: String, subtitle: String },
  setup(props, { slots }) { const icons: Record<string, string> = { success: '✓', warning: '!', error: '×', info: 'i', '404': '404', '500': '500' }; return () => h('section', { class: [`pl-result pl-result--${props.status}`] }, [h('div', { class: 'pl-result__icon' }, slots.icon?.() ?? icons[props.status]), (props.title || slots.title) ? h('h3', slots.title?.() ?? props.title) : null, props.subtitle ? h('p', props.subtitle) : null, slots.extra ? h('footer', slots.extra()) : null]) }
})

export interface StepItem { title: string; description?: string; status?: 'wait' | 'process' | 'finish' | 'error'; disabled?: boolean }
export const Steps = defineComponent({
  name: 'Steps', props: { modelValue: { type: Number, default: 1 }, items: { type: Array as PropType<StepItem[]>, default: () => [] }, direction: { type: String as PropType<'horizontal' | 'vertical'>, default: 'horizontal' }, status: { type: String as PropType<'wait' | 'process' | 'finish' | 'error'>, default: 'process' }, changeable: Boolean, size: { type: String as PropType<'small' | 'medium' | 'large'>, default: 'medium' }, /** @deprecated 使用 size="small" */ small: Boolean }, emits: ['update:modelValue', 'change'],
  setup(props, { slots, emit }) { const state = (index: number, item: StepItem) => item.status ?? (index + 1 < props.modelValue ? 'finish' : index + 1 === props.modelValue ? props.status : 'wait'); const set = (index: number, item: StepItem) => { if (props.changeable && !item.disabled) { emit('update:modelValue', index + 1); emit('change', index + 1, item) } }; return () => h('ol', { class: ['pl-steps', `pl-steps--${props.direction}`, `pl-steps--${props.small ? 'small' : props.size}`] }, props.items.map((item, index) => h('li', { class: `pl-step pl-step--${state(index, item)}` }, [h('button', { type: 'button', disabled: !props.changeable || item.disabled, onClick: () => set(index, item) }, slots.icon?.({ item, index, status: state(index, item) }) ?? (state(index, item) === 'finish' ? '✓' : String(index + 1))), h('div', { class: 'pl-step__content' }, slots.item?.({ item, index, status: state(index, item) }) ?? [h('strong', item.title), item.description ? h('p', item.description) : null]), index < props.items.length - 1 ? h('span', { class: 'pl-step__connector', 'aria-hidden': 'true' }) : null])) ) }
})
