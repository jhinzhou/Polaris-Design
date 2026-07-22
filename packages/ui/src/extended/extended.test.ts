import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { Cascader, InputNumber, InputTag, Transfer } from './data-entry'
import { Menu, Steps } from './navigation-feedback'

describe('扩展组件交互', () => {
  it('InputNumber 按步进更新并遵守上限', async () => {
    const wrapper = mount(InputNumber, { props: { modelValue: 9, min: 0, max: 10 } })
    await wrapper.get('button[aria-label="增加"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([10])
  })

  it('Cascader 支持清空、搜索与完整路径选择', async () => {
    const options = [{ label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] }]
    const wrapper = mount(Cascader, { props: { modelValue: ['zj', 'hz'], options, clearable: true, searchable: true } })
    expect(wrapper.text()).toContain('浙江 / 杭州')
    await wrapper.get('button[aria-label="清空"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([[]])
    expect(wrapper.emitted('clear')).toBeTruthy()
  })

  it('InputTag 按回车添加标签', async () => {
    const wrapper = mount(InputTag, { props: { modelValue: ['Vue'] } })
    const input = wrapper.get('input')
    await input.setValue('TypeScript')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['Vue', 'TypeScript']])
  })

  it('Transfer 把勾选项移动到目标集合', async () => {
    const wrapper = mount(Transfer, { props: { modelValue: ['b'], data: [{ key: 'a', title: 'A' }, { key: 'b', title: 'B' }] } })
    await wrapper.get('input[type="checkbox"]').setValue(true)
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['b', 'a']])
  })

  it('Steps 仅在 changeable 时允许切换', async () => {
    const wrapper = mount(Steps, { props: { modelValue: 1, changeable: true, items: [{ title: 'A' }, { title: 'B' }] } })
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2])
    expect(wrapper.emitted('change')?.[0]).toEqual([2, { title: 'B' }])
  })

  it('Menu 选择条目时同步模型和 select 事件', async () => {
    const wrapper = mount(Menu, { props: { items: [{ key: 'docs', label: '文档' }] } })
    await wrapper.get('button').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['docs'])
    expect(wrapper.emitted('select')?.[0]).toEqual(['docs'])
  })
})
