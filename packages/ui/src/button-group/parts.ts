import { computed, defineComponent, h, inject } from 'vue'
import { buttonGroupKey } from './context'

export const ButtonGroupSeparator = defineComponent({
  name: 'ButtonGroupSeparator',
  props: { decorative: { type: Boolean, default: true } },
  setup(props) {
    const orientation = inject(buttonGroupKey, computed(() => 'horizontal' as const))
    return () => h('div', {
      class: 'pl-button-group__separator',
      role: props.decorative ? 'presentation' : 'separator',
      'aria-orientation': props.decorative ? undefined : orientation.value === 'horizontal' ? 'vertical' : 'horizontal'
    })
  }
})

export const ButtonGroupText = defineComponent({
  name: 'ButtonGroupText',
  props: { as: { type: String, default: 'span' } },
  setup(props, { slots, attrs }) {
    return () => h(props.as, { ...attrs, class: ['pl-button-group__text', attrs.class] }, slots.default?.())
  }
})
