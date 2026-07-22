import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType, type VNode } from 'vue'
import type { TreeOption } from './data-entry'
import { useLocale } from '../locale'

export const Calendar = defineComponent({
  name: 'Calendar',
  props: { modelValue: { type: String, default: () => new Date().toISOString().slice(0, 10) }, locale: String, fullscreen: Boolean, previousAriaLabel: String, nextAriaLabel: String }, emits: ['update:modelValue', 'change'],
  setup(props, { emit }) {
    const locale = useLocale()
    const actualLocale = computed(() => props.locale ?? locale.value.name)
    const cursor = ref(new Date(`${props.modelValue}T00:00:00`)); const year = computed(() => cursor.value.getFullYear()); const month = computed(() => cursor.value.getMonth());
    const days = computed(() => { const first = new Date(year.value, month.value, 1); const count = new Date(year.value, month.value + 1, 0).getDate(); return [...Array(first.getDay()).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)] })
    const weekdays = computed(() => Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(actualLocale.value, { weekday: 'narrow' }).format(new Date(2026, 6, 5 + index))))
    const move = (offset: number) => cursor.value = new Date(year.value, month.value + offset, 1)
    const select = (day: number) => { const value = `${year.value}-${String(month.value + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`; emit('update:modelValue', value); emit('change', value) }
    return () => h('section', { class: ['pl-calendar', { 'pl-calendar--fullscreen': props.fullscreen }] }, [h('header', [h('button', { type: 'button', onClick: () => move(-1), 'aria-label': props.previousAriaLabel ?? locale.value.calendar.previousMonth }, '‹'), h('strong', new Intl.DateTimeFormat(actualLocale.value, { year: 'numeric', month: 'long' }).format(cursor.value)), h('button', { type: 'button', onClick: () => move(1), 'aria-label': props.nextAriaLabel ?? locale.value.calendar.nextMonth }, '›')]), h('div', { class: 'pl-calendar__grid' }, weekdays.value.map(d => h('span', { class: 'pl-calendar__week' }, d)).concat(days.value.map(day => day ? h('button', { type: 'button', class: { active: props.modelValue === `${year.value}-${String(month.value + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` }, onClick: () => select(day) }, String(day)) : h('span'))))])
  }
})

export const Carousel = defineComponent({
  name: 'Carousel',
  props: { items: { type: Array as PropType<Array<{ title: string; description?: string; image?: string }>>, default: () => [] }, modelValue: { type: Number, default: 0 }, autoplay: Boolean, interval: { type: Number, default: 3000 }, loop: { type: Boolean, default: true }, pauseOnHover: { type: Boolean, default: true }, previousAriaLabel: String, nextAriaLabel: String, slideAriaLabel: String }, emits: ['update:modelValue', 'change'],
  setup(props, { slots, emit }) {
    const locale = useLocale()
    let timer: ReturnType<typeof setInterval> | undefined
    const paused = ref(false)
    const set = (index: number) => { if (!props.items.length) return; if (!props.loop && (index < 0 || index >= props.items.length)) return; const next = (index + props.items.length) % props.items.length; emit('update:modelValue', next); emit('change', next) }
    const stop = () => { if (timer) clearInterval(timer); timer = undefined }
    const start = () => { stop(); if (props.autoplay && props.items.length > 1) timer = setInterval(() => { if (!paused.value) set(props.modelValue + 1) }, props.interval) }
    watch(() => [props.autoplay, props.interval, props.items.length], start)
    onMounted(start); onBeforeUnmount(stop)
    return () => { const item = props.items[props.modelValue]; return h('section', { class: 'pl-carousel', 'aria-roledescription': locale.value.aria.carousel, onMouseenter: () => { if (props.pauseOnHover) paused.value = true }, onMouseleave: () => paused.value = false }, [h('div', { class: 'pl-carousel__slide' }, slots.default?.({ item, index: props.modelValue }) ?? (item ? [item.image ? h('img', { src: item.image, alt: '' }) : null, item.title ? h('strong', item.title) : null, item.description ? h('span', item.description) : null] : [])), props.items.length > 1 ? h('button', { type: 'button', onClick: () => set(props.modelValue - 1), 'aria-label': props.previousAriaLabel ?? locale.value.aria.previousSlide }, '‹') : null, props.items.length > 1 ? h('button', { type: 'button', onClick: () => set(props.modelValue + 1), 'aria-label': props.nextAriaLabel ?? locale.value.aria.nextSlide }, '›') : null, h('div', { class: 'pl-carousel__dots' }, props.items.map((_, i) => h('button', { type: 'button', class: { active: i === props.modelValue }, onClick: () => set(i), 'aria-label': props.slideAriaLabel?.replace('{index}', String(i + 1)) ?? locale.value.aria.slide(i + 1) })))]) }
  }
})

export const Comment = defineComponent({
  name: 'Comment',
  props: { author: String, avatar: String, datetime: String, content: String },
  setup(props, { slots }) { return () => h('article', { class: 'pl-comment' }, [props.avatar ? h('img', { class: 'pl-comment__avatar', src: props.avatar, alt: '' }) : props.author ? h('span', { class: 'pl-comment__avatar' }, props.author.slice(0, 1)) : null, h('div', [(props.author || props.datetime) ? h('header', [props.author ? h('strong', props.author) : null, props.datetime ? h('time', props.datetime) : null]) : null, h('div', { class: 'pl-comment__content' }, slots.default?.() ?? props.content), slots.actions ? h('footer', slots.actions()) : null])]) }
})

export interface DescriptionItem { label: string; value?: unknown; span?: number }
export const Descriptions = defineComponent({
  name: 'Descriptions',
  props: { items: { type: Array as PropType<DescriptionItem[]>, default: () => [] }, title: String, extra: String, columns: { type: Number, default: 2 }, bordered: Boolean, layout: { type: String as PropType<'horizontal' | 'vertical'>, default: 'horizontal' }, size: { type: String as PropType<'small' | 'medium' | 'large'>, default: 'medium' }, colon: { type: Boolean, default: true }, labelWidth: [String, Number], emptyText: String },
  setup(props, { slots }) { return () => h('section', { class: ['pl-descriptions', { 'pl-descriptions--bordered': props.bordered }, `pl-descriptions--${props.layout}`, `pl-descriptions--${props.size}`] }, [(props.title || props.extra || slots.title || slots.extra) ? h('header', { class: 'pl-descriptions__header' }, [h('h3', slots.title?.() ?? props.title), h('div', slots.extra?.() ?? props.extra)]) : null, h('dl', { style: { gridTemplateColumns: `repeat(${props.columns}, minmax(0, 1fr))` } }, props.items.map((item, index) => h('div', { style: { gridColumn: `span ${Math.min(props.columns, item.span ?? 1)}` } }, [h('dt', { style: { width: props.labelWidth == null ? undefined : typeof props.labelWidth === 'number' ? `${props.labelWidth}px` : props.labelWidth } }, [slots.label?.({ item, index }) ?? item.label, props.colon && props.layout === 'horizontal' ? h('span', { 'aria-hidden': 'true' }, ':') : null]), h('dd', slots[`item-${index}`]?.({ item, index }) ?? slots.item?.({ item, index }) ?? (item.value == null ? props.emptyText : String(item.value)))])))]) }
})

export const Image = defineComponent({
  name: 'Image',
  props: { src: { type: String, required: true }, alt: { type: String, default: '' }, width: [String, Number], height: [String, Number], fit: { type: String as PropType<'contain' | 'cover' | 'fill' | 'none'>, default: 'cover' }, preview: { type: Boolean, default: true }, fallback: String },
  setup(props) { const locale = useLocale(); const failed = ref(false); const open = ref(false); const source = computed(() => failed.value && props.fallback ? props.fallback : props.src); return () => h('div', { class: 'pl-image' }, [h('img', { src: source.value, alt: props.alt, style: { width: typeof props.width === 'number' ? `${props.width}px` : props.width, height: typeof props.height === 'number' ? `${props.height}px` : props.height, objectFit: props.fit }, onError: () => failed.value = true, onClick: () => { if (props.preview) open.value = true } }), open.value ? h('div', { class: 'pl-image__preview', role: 'dialog', onClick: () => open.value = false }, [h('img', { src: source.value, alt: props.alt }), h('button', { type: 'button', 'aria-label': locale.value.aria.closePreview }, '×')]) : null]) }
})

export interface ListItem { title: string; description?: string; extra?: string }
export const List = defineComponent({
  name: 'List',
  props: { data: { type: Array as PropType<ListItem[]>, default: () => [] }, bordered: { type: Boolean, default: true }, split: { type: Boolean, default: true }, loading: Boolean, loadingText: String, emptyText: String },
  setup(props, { slots }) { return () => h('div', { class: ['pl-list', { 'pl-list--bordered': props.bordered, 'pl-list--split': props.split }] }, props.loading ? h('div', { class: 'pl-list__state' }, slots.loading?.() ?? props.loadingText) : props.data.length ? props.data.map((item, index) => h('div', { class: 'pl-list__item' }, slots.item?.({ item, index }) ?? [h('div', [h('strong', item.title), item.description ? h('p', item.description) : null]), item.extra ? h('span', item.extra) : null])) : h('div', { class: 'pl-list__state' }, slots.empty?.() ?? props.emptyText)) }
})

export const OverflowList = defineComponent({
  name: 'OverflowList',
  props: { items: { type: Array as PropType<string[]>, default: () => [] }, max: { type: Number, default: 4 }, collapseFrom: { type: String as PropType<'start' | 'end'>, default: 'end' } },
  setup(props, { slots }) { const visible = computed(() => props.collapseFrom === 'end' ? props.items.slice(0, props.max) : props.items.slice(-props.max)); const hidden = computed(() => Math.max(0, props.items.length - props.max)); return () => h('div', { class: 'pl-overflow-list' }, [hidden.value && props.collapseFrom === 'start' ? h('span', slots.overflow?.({ count: hidden.value }) ?? `+${hidden.value}`) : null, ...visible.value.map((item, index) => h('span', slots.item?.({ item, index }) ?? item)), hidden.value && props.collapseFrom === 'end' ? h('span', slots.overflow?.({ count: hidden.value }) ?? `+${hidden.value}`) : null]) }
})

export const Statistic = defineComponent({
  name: 'Statistic',
  props: { title: String, value: { type: [Number, String], default: 0 }, prefix: String, suffix: String, precision: Number, trend: { type: String as PropType<'up' | 'down'> } },
  setup(props) { const display = computed(() => typeof props.value === 'number' && props.precision != null ? props.value.toFixed(props.precision) : String(props.value)); return () => h('div', { class: 'pl-statistic' }, [props.title ? h('span', props.title) : null, h('strong', { class: props.trend ? `pl-statistic--${props.trend}` : undefined }, [props.prefix, display.value, props.suffix])]) }
})

export interface TimelineItem { title: string; description?: string; time?: string; status?: 'default' | 'success' | 'warning' | 'danger' }
export const Timeline = defineComponent({
  name: 'Timeline', props: { items: { type: Array as PropType<TimelineItem[]>, default: () => [] }, reverse: Boolean, mode: { type: String as PropType<'left' | 'alternate'>, default: 'left' } },
  setup(props, { slots }) { return () => h('ol', { class: ['pl-timeline', `pl-timeline--${props.mode}`] }, (props.reverse ? [...props.items].reverse() : props.items).map((item, index) => h('li', { class: `pl-timeline__item pl-timeline__item--${item.status ?? 'default'}` }, [h('i'), h('div', slots.item?.({ item, index }) ?? [h('strong', item.title), item.description ? h('p', item.description) : null, item.time ? h('time', item.time) : null])])) ) }
})

export const Tree = defineComponent({
  name: 'Tree',
  props: { data: { type: Array as PropType<TreeOption[]>, default: () => [] }, modelValue: { type: Array as PropType<string[]>, default: () => [] }, expandedKeys: Array as PropType<string[]>, selectedKey: String, checkable: Boolean, defaultExpandAll: Boolean, blockNode: { type: Boolean, default: true }, showLine: Boolean }, emits: ['update:modelValue', 'update:expandedKeys', 'select', 'check', 'expand'],
  setup(props, { emit }) {
    const locale = useLocale()
    const parentKeys = (items: TreeOption[]): string[] => items.flatMap(item => item.children?.length ? [item.key, ...parentKeys(item.children)] : [])
    const internalExpanded = ref<string[]>(props.defaultExpandAll ? parentKeys(props.data) : [])
    const currentExpanded = computed(() => props.expandedKeys ?? internalExpanded.value)
    const render = (items: TreeOption[]): VNode => h('ul', items.map(item => { const open = currentExpanded.value.includes(item.key); const toggle = () => { const next = open ? currentExpanded.value.filter(k => k !== item.key) : [...currentExpanded.value, item.key]; internalExpanded.value = next; emit('update:expandedKeys', next); emit('expand', next, item) }; const check = (checked: boolean) => { const next = checked ? [...new Set([...props.modelValue, item.key])] : props.modelValue.filter(k => k !== item.key); emit('update:modelValue', next); emit('check', next, item) }; return h('li', [h('div', { class: ['pl-tree__node', { 'pl-tree__node--selected': props.selectedKey === item.key }] }, [item.children?.length ? h('button', { class: 'pl-tree__switcher', type: 'button', onClick: toggle, 'aria-label': open ? locale.value.aria.collapse : locale.value.aria.expand, 'aria-expanded': open }, open ? '⌄' : '›') : h('span', { class: 'pl-tree__switcher' }), props.checkable ? h('input', { type: 'checkbox', checked: props.modelValue.includes(item.key), disabled: item.disabled, onChange: (e: Event) => check((e.target as HTMLInputElement).checked) }) : null, h('button', { class: 'pl-tree__label', type: 'button', disabled: item.disabled, onClick: () => emit('select', item.key, item) }, item.title)]), item.children?.length && open ? render(item.children) : null]) }))
    return () => h('div', { class: ['pl-tree', { 'pl-tree--block': props.blockNode, 'pl-tree--line': props.showLine }] }, render(props.data))
  }
})
