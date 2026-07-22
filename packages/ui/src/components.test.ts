import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { SelectRoot } from 'reka-ui'
import Button from './button/Button.vue'
import Input from './input/Input.vue'
import Select from './select/Select.vue'
import Pagination from './pagination/Pagination.vue'
import Table from './table/Table.vue'
import { baseComponentManifests, getBaseComponentManifest } from './manifest'
import * as publicApi from './index'

describe('Button', () => {
  it('loading/disabled 时不派发 click', async () => {
    const w = mount(Button, { props: { loading: true } })
    await w.trigger('click')
    expect(w.emitted('click')).toBeUndefined()
  })
  it('应用 variant class', () => {
    expect(mount(Button, { props: { variant: 'danger' } }).classes()).toContain('pl-btn--danger')
  })
})

describe('Input', () => {
  it('清空时统一更新模型并派发 input/change/clear', async () => {
    const w = mount(Input, { props: { modelValue: 'Polaris', clearable: true } })
    await w.get('button[aria-label="清空"]').trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([''])
    expect(w.emitted('input')?.[0]).toEqual([''])
    expect(w.emitted('change')?.[0]).toEqual([''])
    expect(w.emitted('clear')).toBeTruthy()
  })

  it('支持前后组合插槽和 Enter 事件', async () => {
    const w = mount(Input, { props: { modelValue: '' }, slots: { prepend: 'https://', prefix: 'P', suffix: '.com', append: '搜索' } })
    expect(w.text()).toContain('https://')
    expect(w.text()).toContain('搜索')
    await w.get('input').trigger('keydown', { key: 'Enter' })
    expect(w.emitted('pressEnter')).toBeTruthy()
  })
})

describe('Select（Reka 底层）', () => {
  const options = [{ label: '苹果', value: 'a' }, { label: '香蕉', value: 'b' }]

  it('无值时显示 placeholder', () => {
    const w = mount(Select, { props: { options, placeholder: '请选择水果' } })
    expect(w.find('.pl-select__value').text()).toBe('请选择水果')
    expect(w.find('.pl-select__value--placeholder').exists()).toBe(true)
  })

  it('有值时显示对应 label', () => {
    const w = mount(Select, { props: { options, modelValue: 'b' } })
    expect(w.find('.pl-select__value').text()).toBe('香蕉')
  })

  it('底层选中变化时，向上派发 update:modelValue 与 change', async () => {
    const w = mount(Select, { props: { options } })
    // 驱动 Reka SelectRoot 的模型更新，验证本组件的事件映射
    const root = w.findComponent(SelectRoot) as unknown as { vm: { $emit: (e: string, ...a: unknown[]) => void } }
    root.vm.$emit('update:modelValue', 'b')
    await w.vm.$nextTick()
    expect(w.emitted('update:modelValue')![0]).toEqual(['b'])
    expect(w.emitted('change')![0]).toEqual(['b'])
  })

  it('open 变化映射为 focus / blur', async () => {
    const w = mount(Select, { props: { options } })
    const root = w.findComponent(SelectRoot) as unknown as { vm: { $emit: (e: string, ...a: unknown[]) => void } }
    root.vm.$emit('update:open', true)
    root.vm.$emit('update:open', false)
    await w.vm.$nextTick()
    expect(w.emitted('focus')).toBeTruthy()
    expect(w.emitted('blur')).toBeTruthy()
  })
})

describe('Pagination', () => {
  it('总数算出正确页数并可跳页', async () => {
    const w = mount(Pagination, { props: { modelValue: 1, total: 45, pageSize: 10 } })
    // 页码 1..5
    expect(w.findAll('.pl-pagination__item').some((n) => n.text() === '5')).toBe(true)
  })

  it('切换每页数量时同步具名模型并回到第一页', async () => {
    const w = mount(Pagination, { props: { modelValue: 3, total: 200, pageSize: 10, showPageSize: true } })
    await w.get('select').setValue('20')
    expect(w.emitted('update:pageSize')?.[0]).toEqual([20])
    expect(w.emitted('update:modelValue')?.[0]).toEqual([1])
    expect(w.emitted('change')?.[0]).toEqual([1, 20])
  })
})

describe('Table', () => {
  it('无数据显示 Empty', () => {
    const w = mount(Table, { props: { columns: [{ key: 'a', title: 'A' }], data: [] } })
    expect(w.find('.pl-empty').exists()).toBe(true)
  })
  it('渲染行数据', () => {
    const w = mount(Table, {
      props: { columns: [{ key: 'name', title: '姓名' }], data: [{ name: '张三' }] }
    })
    expect(w.text()).toContain('张三')
  })
  it('支持排序和受控行选择', async () => {
    const w = mount(Table, {
      props: { columns: [{ key: 'score', title: '分数', sortable: true }], data: [{ id: 1, score: 20 }, { id: 2, score: 3 }], rowKey: 'id', selectable: true, selectedKeys: [] }
    })
    await w.findAll('th')[1].trigger('click')
    expect(w.emitted('sortChange')?.[0]).toEqual(['score', 'ascend'])
    expect(w.findAll('tbody tr')[0].text()).toContain('3')
    await w.find('tbody input[type="checkbox"]').setValue(true)
    expect(w.emitted('update:selectedKeys')?.[0]).toEqual([[2]])
    expect(w.emitted('selectionChange')?.[0]?.[0]).toEqual([2])
  })
})

describe('基础组件 AI Manifest', () => {
  it('组件名与 slug 全局唯一', () => {
    const names = baseComponentManifests.map((item) => item.name)
    const slugs = baseComponentManifests.map((item) => item.slug)
    expect(new Set(names).size).toBe(names.length)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('每个组件都有选择规则、可访问性和可运行示例', () => {
    for (const item of baseComponentManifests) {
      expect(item.usage.recommended.length, item.name).toBeGreaterThan(0)
      expect(item.usage.avoid.length, item.name).toBeGreaterThan(0)
      expect(item.accessibility.length, item.name).toBeGreaterThan(0)
      expect(item.example, item.name).toContain(`<${item.name}`)
    }
  })

  it('支持按名称或 slug 检索', () => {
    expect(getBaseComponentManifest('Button')?.slug).toBe('button')
    expect(getBaseComponentManifest('input-otp')?.name).toBe('InputOtp')
  })

  it('Manifest 中的每个组件都从公共入口导出', () => {
    for (const item of baseComponentManifests) {
      expect(publicApi[item.name as keyof typeof publicApi], item.name).toBeTruthy()
    }
    expect(baseComponentManifests).toHaveLength(77)
  })

  it('浮层组件使用统一的开关与方位命名', () => {
    for (const name of ['Dialog', 'Sheet', 'Popover', 'Tooltip', 'DropdownMenu']) {
      const item = getBaseComponentManifest(name)!
      expect(item.props.modelValue, name).toBeTruthy()
      expect(item.events?.['update:modelValue'], name).toBeTruthy()
      expect(item.events?.openChange, name).toBeTruthy()
    }
    for (const name of ['Sheet', 'Popover', 'Tooltip', 'DropdownMenu']) {
      const item = getBaseComponentManifest(name)!
      expect(item.props.placement, name).toBeTruthy()
      expect(item.props.side, `${name} 不应再推荐 side`).toBeUndefined()
    }
  })

  it('可关闭内容统一使用 closable 与 close', () => {
    for (const name of ['Alert', 'Badge', 'Tag', 'Toast']) {
      const item = getBaseComponentManifest(name)!
      expect(item.props.closable, name).toBeTruthy()
      expect(item.events?.close, name).toBeTruthy()
    }
    expect(getBaseComponentManifest('Badge')?.props.removable).toBeUndefined()
  })
})
