import type { PolarisLocale } from './types'

export const zhCN: PolarisLocale = {
  name: 'zh-CN',
  aria: {
    close: '关闭',
    closeNotification: '关闭通知',
    closePreview: '关闭预览',
    closeSidebar: '关闭侧边栏',
    closeTab: '关闭标签',
    addTab: '新增标签',
    clear: '清空',
    hidePassword: '隐藏密码',
    showPassword: '显示密码',
    breadcrumb: '面包屑',
    more: '更多',
    inPageNavigation: '页内导航',
    decrease: '减少',
    increase: '增加',
    remove: value => `移除 ${value}`,
    rate: '评分',
    backTop: '返回顶部',
    selectAll: '全选',
    selectRow: index => `选择第 ${index} 行`,
    currentValue: value => `当前值 ${value}`,
    otpDigit: index => `验证码第 ${index} 位`,
    toggleSidebar: '切换侧边栏',
    collapse: '收起',
    expand: '展开',
    previousSlide: '上一张',
    nextSlide: '下一张',
    slide: index => `前往第 ${index} 张`,
    carousel: '轮播图'
  },
  common: { confirm: '确定', cancel: '取消', loading: '加载中', empty: '暂无数据' },
  pagination: {
    label: '分页',
    total: total => `共 ${total} 条`,
    pageSize: size => `${size} 条/页`,
    previous: '上一页',
    next: '下一页',
    jumper: '前往',
    page: '页'
  },
  calendar: { previousMonth: '上个月', nextMonth: '下个月' }
}

export default zhCN
