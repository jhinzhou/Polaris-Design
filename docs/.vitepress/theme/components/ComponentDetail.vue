<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { getBaseComponentManifest } from '@polaris/ui/manifest'
import ComponentPreview from './ComponentPreview.vue'
import { getComponentExamples } from './componentExamples'

const props = defineProps<{ name: string }>()
const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
const prefix = computed(() => isEn.value ? '/en' : '')
const manifest = computed(() => getBaseComponentManifest(props.name))
const activeExample = ref(0)
const view = ref<'preview' | 'code'>('preview')
const copied = ref(false)
const examples = computed(() => {
  const items = manifest.value ? getComponentExamples(manifest.value) : []
  if (!isEn.value) return items
  return items.map((item, index) => ({
    ...item,
    title: index === 0 ? 'Basic usage' : `Example ${index + 1}`,
    description: `A live ${props.name} example. Switch to Code to inspect the corresponding Vue usage.`
  }))
})
const installNames = computed(() => ({
  ButtonGroup: 'ButtonGroup, ButtonGroupSeparator, ButtonGroupText',
  Sidebar: 'Sidebar, SidebarProvider, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, useSidebar'
} as Record<string, string>)[props.name] ?? props.name)
const installCode = computed(() => `import { ${installNames.value} } from '@polaris/ui'`)
const compoundParts = computed(() => ({
  ButtonGroup: [
    ['ButtonGroupSeparator', '在操作区内建立视觉分隔，可选择是否暴露 separator 语义。'],
    ['ButtonGroupText', '为输入框或操作提供不可交互的前后文本附件。']
  ],
  Sidebar: [
    ['SidebarProvider', '管理 open/defaultOpen、storageKey、宽度、断点和 Cmd/Ctrl+B 快捷键。'],
    ['SidebarTrigger / SidebarRail', '显式按钮与边缘热区，两者都调用统一的 toggleSidebar。'],
    ['SidebarInset', '承载侧边栏旁的主内容区域。'],
    ['SidebarHeader / Content / Footer', '划分固定头尾与可滚动主体。'],
    ['SidebarGroup / GroupLabel / GroupContent', '组织一组有标题的导航入口。'],
    ['SidebarMenu / MenuItem / MenuButton', '语义化菜单结构；MenuButton 支持 active、size、disabled 与折叠 tooltip。'],
    ['SidebarMenuBadge / MenuAction', '菜单项右侧的数量提示和附加操作。'],
    ['SidebarMenuSub / MenuSubItem / MenuSubButton', '构建二级导航。'],
    ['SidebarInput / SidebarSeparator', '侧栏内的搜索输入与内容分隔。'],
    ['useSidebar()', '返回 state、open、setOpen、openMobile、setOpenMobile、isMobile 与 toggleSidebar。']
  ],
  RangeCalendar: [['DateRangeValue', '字符串日期模型：{ start?: string; end?: string }，避免业务层依赖内部日期对象。']]
} as Record<string, string[][]>)[props.name] ?? [])
const currentExample = computed(() => examples.value[activeExample.value] ?? examples.value[0])
watch(() => props.name, () => { activeExample.value = 0; view.value = 'preview' })
function selectExample(index: number) {
  activeExample.value = index
  view.value = 'preview'
  copied.value = false
}
async function copyCode() {
  const code = currentExample.value?.code
  if (!code) return
  await navigator.clipboard?.writeText(code)
  copied.value = true
  window.setTimeout(() => { copied.value = false }, 1600)
}
function categoryLabel(value: string) { return ({ action: '操作', form: '表单', 'data-display': '数据展示', navigation: '导航', feedback: '反馈', overlay: '浮层', disclosure: '展开收起', layout: '布局' } as Record<string, string>)[value] ?? value }
function localizedCategory(value: string) {
  if (!isEn.value) return categoryLabel(value)
  return ({ action: 'Actions', form: 'Form', 'data-display': 'Data Display', navigation: 'Navigation', feedback: 'Feedback', overlay: 'Overlay', disclosure: 'Disclosure', layout: 'Layout' } as Record<string, string>)[value] ?? value
}
const componentDescription = computed(() => isEn.value
  ? `A typed and accessible ${props.name} component that follows Polaris API, token and AI contract conventions.`
  : manifest.value?.description)
const propDescription = (key: string, value: string) => isEn.value ? `Configuration for the ${key} property.` : value
const eventDescription = (key: string, value: string) => isEn.value ? `Emitted when ${key} occurs.` : value
const slotDescription = (key: string, value: string) => isEn.value ? `Custom content for the ${key} slot.` : value
</script>

<template>
  <article v-if="manifest" class="pl-component-doc">
    <header class="pl-component-doc__header">
      <div class="pl-component-doc__crumb"><a :href="`${prefix}/components/`">{{ isEn ? 'Components' : '组件' }}</a><span>/</span><span>{{ manifest.name }}</span></div>
      <div class="pl-component-doc__title-row"><div><div class="pl-component-doc__badges"><span>{{ localizedCategory(manifest.category) }}</span><span>{{ manifest.status }}</span><span>v{{ manifest.since }}</span></div><h1>{{ manifest.name }}</h1><p>{{ componentDescription }}</p></div><a class="pl-component-doc__manifest" :href="`/ai/base-components.json#${manifest.slug}`">{'{ }'} AI Manifest</a></div>
    </header>

    <section class="pl-doc-section pl-doc-section--examples">
      <div class="pl-doc-section__intro"><span>Examples</span><h2>{{ isEn ? 'Examples' : '使用示例' }}</h2><p>{{ isEn ? 'Switch between live behavior and the corresponding Vue code.' : '在同一个工作台里切换不同功能，预览与代码保持一一对应。' }}</p></div>
      <article class="pl-example-workbench">
        <header class="pl-example-workbench__toolbar">
          <div class="pl-example-switcher" role="tablist" :aria-label="isEn ? 'Examples' : '示例功能'">
            <button v-for="(example, index) in examples" :id="`example-tab-${index}`" :key="example.title" type="button" role="tab" :aria-selected="activeExample === index" :aria-controls="`example-panel-${index}`" :class="{ active: activeExample === index }" @click="selectExample(index)">{{ example.title }}</button>
          </div>
          <div class="pl-example-view" role="group" :aria-label="isEn ? 'Example view' : '示例视图'">
            <button type="button" :class="{ active: view === 'preview' }" @click="view = 'preview'">{{ isEn ? 'Preview' : '预览' }}</button>
            <button type="button" :class="{ active: view === 'code' }" @click="view = 'code'">{{ isEn ? 'Code' : '代码' }}</button>
          </div>
        </header>
        <div class="pl-example-workbench__meta">
          <p>{{ currentExample.description }}</p>
          <button v-if="view === 'code'" type="button" class="pl-example-copy" @click="copyCode">{{ copied ? (isEn ? 'Copied' : '已复制') : (isEn ? 'Copy code' : '复制代码') }}</button>
        </div>
        <div :id="`example-panel-${activeExample}`" role="tabpanel" :aria-labelledby="`example-tab-${activeExample}`">
          <div v-if="view === 'preview'" class="pl-example-workbench__canvas"><ComponentPreview :name="manifest.name" :example-key="currentExample.key" /></div>
          <div v-else class="pl-example-workbench__code"><pre><code>{{ currentExample.code }}</code></pre></div>
        </div>
      </article>
    </section>

    <section class="pl-doc-section"><div class="pl-doc-section__intro"><span>Installation</span><h2>{{ isEn ? 'Import' : '使用方式' }}</h2><p>{{ isEn ? 'Import components from the public entry. Shared styles are loaded once at the application entry.' : '组件从统一入口导入，样式只需在应用入口引入一次。' }}</p></div><div class="pl-install-code"><code>{{ installCode }}</code><button type="button" @click="navigator.clipboard?.writeText(installCode)">{{ isEn ? 'Copy' : '复制' }}</button></div></section>

    <section class="pl-doc-section"><div class="pl-doc-section__intro"><span>API Reference</span><h2>Props</h2><p>{{ isEn ? 'Public properties are typed and synchronized with the AI manifest.' : '所有公开属性均由 TypeScript 约束，并同步进入 AI Manifest。' }}</p></div><div class="pl-props-table"><table><thead><tr><th>{{ isEn ? 'Name' : '名称' }}</th><th>{{ isEn ? 'Type' : '类型' }}</th><th>{{ isEn ? 'Default' : '默认值' }}</th><th>{{ isEn ? 'Description' : '说明' }}</th></tr></thead><tbody><tr v-for="(spec, key) in manifest.props" :key="key"><td><code>{{ key }}</code><sup v-if="spec.required">{{ isEn ? 'required' : '必填' }}</sup></td><td><code>{{ spec.type }}</code></td><td><code>{{ spec.default ?? '—' }}</code></td><td>{{ propDescription(String(key), spec.description) }}</td></tr></tbody></table></div></section>

    <section v-if="manifest.events && Object.keys(manifest.events).length" class="pl-doc-section"><div class="pl-doc-section__intro"><span>Events</span><h2>{{ isEn ? 'Events' : '事件' }}</h2></div><div class="pl-props-table"><table><thead><tr><th>{{ isEn ? 'Name' : '名称' }}</th><th>{{ isEn ? 'Description' : '说明' }}</th></tr></thead><tbody><tr v-for="(description, key) in manifest.events" :key="key"><td><code>{{ key }}</code></td><td>{{ eventDescription(String(key), description) }}</td></tr></tbody></table></div></section>

    <section v-if="manifest.slots && Object.keys(manifest.slots).length" class="pl-doc-section"><div class="pl-doc-section__intro"><span>Slots</span><h2>{{ isEn ? 'Slots' : '插槽' }}</h2><p>{{ isEn ? 'Extend content through public slots without relying on internal CSS selectors.' : '通过插槽扩展内容结构，不依赖内部 CSS 选择器。' }}</p></div><div class="pl-props-table"><table><thead><tr><th>{{ isEn ? 'Name' : '名称' }}</th><th>{{ isEn ? 'Description' : '说明' }}</th></tr></thead><tbody><tr v-for="(description, key) in manifest.slots" :key="key"><td><code>{{ key }}</code></td><td>{{ slotDescription(String(key), description) }}</td></tr></tbody></table></div></section>

    <section v-if="compoundParts.length" class="pl-doc-section"><div class="pl-doc-section__intro"><span>Composition</span><h2>{{ isEn ? 'Compound parts' : '组合部件' }}</h2><p>{{ isEn ? 'Complex components keep parts composable while sharing one state context.' : '复杂组件保持部件可组合，同时由统一上下文管理状态。' }}</p></div><div class="pl-props-table"><table><thead><tr><th>{{ isEn ? 'Export' : '导出' }}</th><th>{{ isEn ? 'Purpose' : '用途' }}</th></tr></thead><tbody><tr v-for="part in compoundParts" :key="part[0]"><td><code>{{ part[0] }}</code></td><td>{{ isEn ? `Public composable part of ${manifest.name}.` : part[1] }}</td></tr></tbody></table></div></section>

    <section class="pl-doc-section pl-doc-section--rules"><div class="pl-rule-card pl-rule-card--good"><div><span>✓</span><h3>{{ isEn ? 'Use when' : '适合使用' }}</h3></div><ul v-if="!isEn"><li v-for="item in manifest.usage.recommended" :key="item">{{ item }}</li></ul><ul v-else><li>The component semantics match the product task.</li><li>The public API covers the required behavior.</li></ul></div><div class="pl-rule-card pl-rule-card--avoid"><div><span>×</span><h3>{{ isEn ? 'Avoid when' : '避免这样用' }}</h3></div><ul v-if="!isEn"><li v-for="item in manifest.usage.avoid" :key="item">{{ item }}</li></ul><ul v-else><li>A simpler semantic component communicates the intent better.</li><li>The design requires internal CSS or DOM dependencies.</li></ul></div></section>

    <section class="pl-doc-section"><div class="pl-doc-section__intro"><span>Accessibility</span><h2>{{ isEn ? 'Accessibility' : '可访问性' }}</h2><p>{{ isEn ? 'Interactive components prefer Reka UI primitives for consistent focus and keyboard behavior.' : '交互组件优先基于 Reka UI 原语封装，保证一致的焦点与键盘行为。' }}</p></div><ul v-if="!isEn" class="pl-accessibility-list"><li v-for="item in manifest.accessibility" :key="item"><span>✓</span>{{ item }}</li></ul><ul v-else class="pl-accessibility-list"><li><span>✓</span>Provide visible labels and accessible names for product-specific content.</li><li><span>✓</span>Keep keyboard and focus behavior supplied by the component.</li></ul></section>

    <section class="pl-ai-contract"><div><span>AI-ready contract</span><h2>{{ isEn ? 'What does this component mean to an AI?' : '这个组件对 AI 意味着什么？' }}</h2><p>{{ isEn ? 'Name, purpose, props, constraints, accessibility and examples are structured data that agents can inspect before generating code.' : '名称、用途、Props、推荐与禁止场景、可访问性和正确示例均为结构化数据。Agent 可以检索、比较并在生成代码前验证。' }}</p></div><pre><code>{
  "name": "{{ manifest.name }}",
  "category": "{{ manifest.category }}",
  "status": "{{ manifest.status }}",
  "props": {{ JSON.stringify(Object.keys(manifest.props)) }}
}</code></pre></section>
  </article>
  <div v-else class="pl-catalog-empty"><strong>{{ isEn ? 'Component not found' : '组件不存在' }}</strong><p>{{ isEn ? 'Return to the component catalog and choose another entry.' : '请返回组件目录重新选择。' }}</p></div>
</template>
