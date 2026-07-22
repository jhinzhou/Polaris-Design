import { defineConfig } from 'vitepress'
import { baseComponentManifests, type BaseComponentCategory } from '../../packages/ui/src/manifest'

const categoryNames = {
  zh: {
    action: '操作', form: '表单', 'data-display': '数据展示', navigation: '导航',
    feedback: '反馈', overlay: '浮层', disclosure: '展开收起', layout: '布局'
  },
  en: {
    action: 'Actions', form: 'Form', 'data-display': 'Data Display', navigation: 'Navigation',
    feedback: 'Feedback', overlay: 'Overlay', disclosure: 'Disclosure', layout: 'Layout'
  }
} satisfies Record<'zh' | 'en', Record<BaseComponentCategory, string>>

function componentSidebar(language: 'zh' | 'en') {
  const prefix = language === 'en' ? '/en' : ''
  return (Object.keys(categoryNames[language]) as BaseComponentCategory[]).map(category => ({
    text: categoryNames[language][category],
    collapsed: false,
    items: baseComponentManifests
      .filter(item => item.category === category)
      .map(item => ({
        text: language === 'en' ? item.name : `${item.name} ${item.title}`,
        link: `${prefix}/components/${item.slug}`
      }))
  }))
}

const zhTheme = {
  siteTitle: 'Polaris Design',
  nav: [
    { text: '指南', link: '/guide/' },
    { text: '组件', link: '/components/' },
    { text: '设计系统', items: [
      { text: '设计令牌', link: '/guide/tokens' },
      { text: '主题系统', link: '/guide/theme' },
      { text: '国际化', link: '/guide/i18n' },
      { text: '业务组件（规划）', link: '/business/customer-selector' }
    ] },
    { text: 'AI 契约', link: '/ai/' }
  ],
  sidebar: {
    '/guide/': [
      { text: '开始', items: [
        { text: '快速开始', link: '/guide/' },
        { text: '安装与项目配置', link: '/guide/installation' },
        { text: '全量与按需导入', link: '/guide/imports' }
      ] },
      { text: '开发指南', items: [
        { text: '国际化', link: '/guide/i18n' },
        { text: '主题系统', link: '/guide/theme' },
        { text: '设计令牌', link: '/guide/tokens' },
        { text: 'TypeScript 与 SSR', link: '/guide/typescript-ssr' },
        { text: '组件 API 规范', link: '/guide/api-conventions' }
      ] }
    ],
    '/components/': [
      { text: '概览', items: [{ text: '组件目录', link: '/components/' }] },
      ...componentSidebar('zh')
    ],
    '/business/': [{ text: '业务组件 · 规划', items: [{ text: 'CustomerSelector', link: '/business/customer-selector' }] }],
    '/ai/': [
      { text: 'AI Native', items: [{ text: '设计原则', link: '/ai/' }, { text: '组件 Manifest', link: '/ai/manifests' }] },
      { text: '机器可读资源', items: [{ text: '基础组件 JSON', link: '/ai/base-components.json' }, { text: 'LLM 指引', link: '/llms.txt' }] }
    ]
  },
  outline: { level: [2, 3] as [number, number], label: '本页内容' },
  search: { provider: 'local' as const, options: { translations: { button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' }, modal: { noResultsText: '没有找到结果', resetButtonTitle: '清除查询', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } } } },
  docFooter: { prev: '上一页', next: '下一页' },
  lastUpdated: { text: '最后更新于' },
  returnToTopLabel: '返回顶部',
  sidebarMenuLabel: '菜单',
  darkModeSwitchLabel: '外观',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
  footer: { message: 'Built for humans and agents.', copyright: 'Polaris Design · Vue 3 · Reka UI · TypeScript' }
}

const enTheme = {
  siteTitle: 'Polaris Design',
  nav: [
    { text: 'Guide', link: '/en/guide/' },
    { text: 'Components', link: '/en/components/' },
    { text: 'Design System', items: [
      { text: 'Design Tokens', link: '/en/guide/tokens' },
      { text: 'Theming', link: '/en/guide/theme' },
      { text: 'Internationalization', link: '/en/guide/i18n' },
      { text: 'Business Components (Roadmap)', link: '/en/business/customer-selector' }
    ] },
    { text: 'AI Contract', link: '/en/ai/' }
  ],
  sidebar: {
    '/en/guide/': [
      { text: 'Getting Started', items: [
        { text: 'Introduction', link: '/en/guide/' },
        { text: 'Installation', link: '/en/guide/installation' },
        { text: 'Full and On-demand Imports', link: '/en/guide/imports' }
      ] },
      { text: 'Development', items: [
        { text: 'Internationalization', link: '/en/guide/i18n' },
        { text: 'Theming', link: '/en/guide/theme' },
        { text: 'Design Tokens', link: '/en/guide/tokens' },
        { text: 'TypeScript and SSR', link: '/en/guide/typescript-ssr' },
        { text: 'API Conventions', link: '/en/guide/api-conventions' }
      ] }
    ],
    '/en/components/': [
      { text: 'Overview', items: [{ text: 'Component Catalog', link: '/en/components/' }] },
      ...componentSidebar('en')
    ],
    '/en/business/': [{ text: 'Business Components · Roadmap', items: [{ text: 'CustomerSelector', link: '/en/business/customer-selector' }] }],
    '/en/ai/': [
      { text: 'AI Native', items: [{ text: 'Principles', link: '/en/ai/' }, { text: 'Component Manifest', link: '/en/ai/manifests' }] },
      { text: 'Machine-readable', items: [{ text: 'Base Components JSON', link: '/ai/base-components.json' }, { text: 'LLM Guide', link: '/llms.txt' }] }
    ]
  },
  outline: { level: [2, 3] as [number, number], label: 'On this page' },
  search: { provider: 'local' as const },
  docFooter: { prev: 'Previous page', next: 'Next page' },
  lastUpdated: { text: 'Last updated' },
  returnToTopLabel: 'Back to top',
  sidebarMenuLabel: 'Menu',
  darkModeSwitchLabel: 'Appearance',
  lightModeSwitchTitle: 'Switch to light theme',
  darkModeSwitchTitle: 'Switch to dark theme',
  footer: { message: 'Built for humans and agents.', copyright: 'Polaris Design · Vue 3 · Reka UI · TypeScript' }
}

export default defineConfig({
  base: process.env.DOCS_BASE_PATH || '/',
  titleTemplate: ':title · Polaris Design',
  cleanUrls: true,
  lastUpdated: true,
  metaChunk: true,
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'Polaris Design',
      description: '面向人与 AI 的 Vue 3 基础组件系统',
      themeConfig: zhTheme
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Polaris Design',
      description: 'An AI-friendly Vue 3 foundation component system',
      themeConfig: enTheme
    }
  },
  head: [
    ['meta', { name: 'theme-color', content: '#09090b' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Polaris Design · AI Native Vue Components' }],
    ['meta', { property: 'og:description', content: 'Typed, accessible and machine-readable Vue 3 components.' }]
  ]
})
