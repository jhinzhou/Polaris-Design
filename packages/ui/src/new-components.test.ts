import { defineComponent, h, nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  Button, ButtonGroup, ButtonGroupSeparator, RangeCalendar, ScrollArea, Shimmer,
  Sidebar, SidebarContent, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarProvider, SidebarTrigger
} from './index'

describe('新增组合组件', () => {
  it('ButtonGroup 提供统一分组语义与方向', () => {
    const wrapper = mount(ButtonGroup, {
      props: { orientation: 'vertical', label: '编辑操作' },
      slots: { default: () => [
        h(Button, { variant: 'outline' }, () => '撤销'),
        h(ButtonGroupSeparator),
        h(Button, { variant: 'outline' }, () => '重做')
      ] }
    })
    expect(wrapper.attributes('role')).toBe('group')
    expect(wrapper.attributes('aria-label')).toBe('编辑操作')
    expect(wrapper.attributes('data-orientation')).toBe('vertical')
    expect(wrapper.findAll('button')).toHaveLength(2)
  })

  it('RangeCalendar 以字符串日期展示双月范围', () => {
    const wrapper = mount(RangeCalendar, {
      props: { modelValue: { start: '2026-07-12', end: '2026-07-18' }, numberOfMonths: 2 }
    })
    expect(wrapper.findAll('.pl-range-calendar__grid')).toHaveLength(2)
    expect(wrapper.find('[data-selection-start]').exists()).toBe(true)
    expect(wrapper.find('[data-selection-end]').exists()).toBe(true)
    expect(wrapper.get('[aria-label="上个月"]')).toBeTruthy()
  })

  it('ScrollArea 同时渲染横纵滚动条', () => {
    const wrapper = mount(ScrollArea, { props: { width: 320, height: 160, orientation: 'both', type: 'always' }, slots: { default: '长内容' } })
    expect(wrapper.attributes('style')).toContain('width: 320px')
    expect(wrapper.findAll('.pl-scroll-area__scrollbar')).toHaveLength(2)
    expect(wrapper.find('.pl-scroll-area__viewport').text()).toContain('长内容')
  })

  it('SidebarProvider 统一管理折叠状态和触发器', async () => {
    const Demo = defineComponent({
      components: { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger },
      template: '<SidebarProvider :default-open="true" storage-key=""><Sidebar collapsible="icon"><SidebarContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton active>概览</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarContent></Sidebar><SidebarInset><SidebarTrigger /></SidebarInset></SidebarProvider>'
    })
    const wrapper = mount(Demo)
    expect(wrapper.get('.pl-sidebar').attributes('data-state')).toBe('expanded')
    await wrapper.get('.pl-sidebar-trigger').trigger('click')
    await nextTick()
    expect(wrapper.get('.pl-sidebar').attributes('data-state')).toBe('collapsed')
    expect(wrapper.get('.pl-sidebar-menu__button').attributes('aria-current')).toBe('page')
  })

  it('Shimmer 暴露速度、方向和减弱动画兼容类', () => {
    const wrapper = mount(Shimmer, { props: { duration: 1200, reverse: true, once: true, color: '#7c3aed' }, slots: { default: '生成中' } })
    expect(wrapper.classes()).toContain('pl-shimmer--reverse')
    expect(wrapper.classes()).toContain('pl-shimmer--once')
    expect(wrapper.attributes('style')).toContain('--pl-shimmer-duration: 1200ms')
    expect(wrapper.text()).toBe('生成中')
  })
})
