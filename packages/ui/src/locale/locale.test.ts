import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { describe, expect, it } from 'vitest'
import ConfigProvider from '../config-provider/ConfigProvider.vue'
import Input from '../input/Input.vue'
import Pagination from '../pagination/Pagination.vue'
import { enUS } from './en-us'

describe('Polaris locale', () => {
  it('keeps zh-CN as the backwards-compatible default', () => {
    const wrapper = mount(Input, { props: { modelValue: 'Polaris', clearable: true } })
    expect(wrapper.get('button').attributes('aria-label')).toBe('清空')
  })

  it('localizes nested components through ConfigProvider', () => {
    const wrapper = mount(ConfigProvider, {
      props: { locale: enUS },
      slots: { default: () => h(Input, { modelValue: 'Polaris', clearable: true }) }
    })
    expect(wrapper.get('button').attributes('aria-label')).toBe('Clear')
  })

  it('uses locale messages while preserving component-level overrides', () => {
    const wrapper = mount(ConfigProvider, {
      props: { locale: enUS },
      slots: {
        default: () => h(Pagination, {
          modelValue: 1,
          total: 24,
          showTotal: true,
          showPageSize: true,
          prevAriaLabel: 'Back'
        })
      }
    })
    expect(wrapper.text()).toContain('24 items')
    expect(wrapper.get('button').attributes('aria-label')).toBe('Back')
    expect(wrapper.get('select').text()).toContain('10 / page')
  })
})
