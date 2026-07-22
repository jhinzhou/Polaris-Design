import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref, type PropType } from 'vue'
import { ArrowUp } from '@lucide/vue'
import { useLocale } from '../locale'

export const Affix = defineComponent({
  name: 'Affix',
  props: { offsetTop: { type: Number, default: 0 }, zIndex: { type: Number, default: 20 } },
  setup(props, { slots }) {
    return () => h('div', { class: 'pl-affix', style: { top: `${props.offsetTop}px`, zIndex: props.zIndex } }, slots.default?.())
  }
})

export const BackTop = defineComponent({
  name: 'BackTop',
  props: { visibilityHeight: { type: Number, default: 240 }, target: Function as PropType<() => HTMLElement | Window>, size: { type: Number, default: 40 }, radius: { type: [String, Number], default: 12 }, right: { type: Number, default: 24 }, bottom: { type: Number, default: 24 }, behavior: { type: String as PropType<ScrollBehavior>, default: 'smooth' } },
  setup(props, { slots }) {
    const locale = useLocale()
    const visible = ref(false)
    let scrollTarget: HTMLElement | Window | undefined
    const update = () => { visible.value = (scrollTarget instanceof Window ? scrollTarget.scrollY : scrollTarget?.scrollTop ?? 0) >= props.visibilityHeight }
    const back = () => scrollTarget?.scrollTo?.({ top: 0, behavior: props.behavior })
    onMounted(() => {
      scrollTarget = props.target?.() ?? window
      scrollTarget.addEventListener('scroll', update, { passive: true })
      update()
    })
    onBeforeUnmount(() => scrollTarget?.removeEventListener('scroll', update))
    return () => visible.value ? h('button', { class: 'pl-back-top', type: 'button', 'aria-label': locale.value.aria.backTop, style: { width: `${props.size}px`, height: `${props.size}px`, right: `${props.right}px`, bottom: `${props.bottom}px`, borderRadius: typeof props.radius === 'number' ? `${props.radius}px` : props.radius }, onClick: back }, slots.default?.() ?? h(ArrowUp, { size: Math.round(props.size * .45), 'aria-hidden': 'true' })) : null
  }
})

export const Link = defineComponent({
  name: 'Link',
  props: {
    href: { type: String, default: '#' }, target: String,
    status: { type: String as PropType<'default' | 'primary' | 'success' | 'warning' | 'danger'>, default: 'primary' },
    disabled: { type: Boolean, default: false }, underline: { type: Boolean, default: false }
  },
  emits: ['click'],
  setup(props, { slots, emit }) {
    return () => h('a', {
      class: ['pl-link', `pl-link--${props.status}`, { 'pl-link--underline': props.underline, 'pl-is-disabled': props.disabled }],
      href: props.disabled ? undefined : props.href, target: props.target, 'aria-disabled': props.disabled || undefined,
      onClick: (event: MouseEvent) => { if (props.disabled) event.preventDefault(); else emit('click', event) }
    }, slots.default?.() ?? props.href)
  }
})

export const Space = defineComponent({
  name: 'Space',
  props: {
    direction: { type: String as PropType<'horizontal' | 'vertical'>, default: 'horizontal' },
    size: { type: String as PropType<'small' | 'medium' | 'large'>, default: 'medium' },
    wrap: { type: Boolean, default: false }, align: { type: String as PropType<'start' | 'center' | 'end' | 'baseline'>, default: 'center' }
  },
  setup(props, { slots }) {
    return () => h('div', { class: ['pl-space', `pl-space--${props.direction}`, `pl-space--${props.size}`, { 'pl-space--wrap': props.wrap }], style: { alignItems: props.align } }, slots.default?.())
  }
})

export const Typography = defineComponent({
  name: 'Typography',
  props: {
    as: { type: String, default: 'p' }, type: { type: String as PropType<'primary' | 'secondary' | 'success' | 'warning' | 'danger'>, default: 'primary' },
    heading: { type: Number as PropType<1 | 2 | 3 | 4 | 5 | 6> }, bold: { type: Boolean, default: false }, code: { type: Boolean, default: false }, ellipsis: { type: Boolean, default: false }
  },
  setup(props, { slots }) {
    const tag = computed(() => props.heading ? `h${props.heading}` : props.code ? 'code' : props.as)
    return () => h(tag.value, { class: ['pl-typography', `pl-typography--${props.type}`, { 'pl-typography--bold': props.bold, 'pl-typography--ellipsis': props.ellipsis }] }, slots.default?.())
  }
})

export const Watermark = defineComponent({
  name: 'Watermark',
  props: { content: String, image: String, gap: { type: Number, default: 120 }, rotate: { type: Number, default: -18 }, fontSize: { type: Number, default: 14 }, color: { type: String, default: '#18181b' }, opacity: { type: Number, default: .12 }, zIndex: { type: Number, default: 9 } },
  setup(props, { slots }) {
    const background = computed(() => {
      if (props.image) return `url("${props.image.replace(/["')]/g, '')}")`
      if (!props.content) return undefined
      const text = props.content.replace(/[&<>"']/g, '')
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${props.gap}" height="${props.gap}"><text x="12" y="56" fill="${props.color}" fill-opacity="${props.opacity}" font-size="${props.fontSize}" transform="rotate(${props.rotate} 60 60)">${text}</text></svg>`
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    })
    return () => h('div', { class: 'pl-watermark' }, [h('div', { class: 'pl-watermark__content' }, slots.default?.()), h('div', { class: 'pl-watermark__overlay', 'aria-hidden': 'true', style: { backgroundImage: background.value, backgroundSize: `${props.gap}px ${props.gap}px`, zIndex: props.zIndex } })])
  }
})
