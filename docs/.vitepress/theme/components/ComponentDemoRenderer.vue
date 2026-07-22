<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import * as PolarisUi from '@polaris/ui'
import {
  Button, ButtonGroupSeparator, ButtonGroupText, Card, FormItem, Input,
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem,
  SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, Typography
} from '@polaris/ui'
import type { PreviewCase } from './componentExamples'

const props = defineProps<{ name: string; preview: PreviewCase }>()
const component = computed(() => (PolarisUi as Record<string, unknown>)[props.name])
const model = ref<unknown>()
const overlayOpen = ref(false)
const scrollHost = ref<HTMLElement>()
const anchorHost = ref<HTMLElement>()
const scrollTarget = () => scrollHost.value as HTMLElement
const anchorTarget = () => anchorHost.value as HTMLElement
watch(() => props.preview, (preview) => {
  model.value = preview.props.modelValue
  overlayOpen.value = false
}, { immediate: true })

const componentProps = computed(() => {
  const values = { ...props.preview.props }
  if (Object.prototype.hasOwnProperty.call(values, 'modelValue')) values.modelValue = model.value
  return values
})
const propsWithoutModel = computed(() => {
  const { modelValue: _modelValue, ...values } = componentProps.value
  return values
})
const hasDefaultSlot = computed(() => ['Affix', 'Alert', 'Badge', 'Button', 'Card', 'Collapsible', 'Grid', 'Link', 'Shimmer', 'Space', 'Tag', 'Typography', 'Watermark'].includes(props.name))
</script>

<template>
  <div class="pl-demo-renderer">
    <template v-if="preview.demo === 'feedback-trigger'">
      <Button size="small" @click="overlayOpen = true">显示{{ name === 'Toast' ? '消息' : name === 'Notification' ? '通知' : '提示' }}</Button>
      <component v-if="overlayOpen" :is="component" v-bind="propsWithoutModel" :model-value="overlayOpen" @update:model-value="overlayOpen = Boolean($event)">
        <template v-if="name === 'Alert'" #action><Button variant="ghost" size="small" @click="overlayOpen = false">已知道</Button></template>
      </component>
    </template>
    <div v-else-if="preview.demo === 'typography-system'" class="pl-doc-type-scale">
      <Typography :heading="1">页面标题</Typography><Typography :heading="2">区块标题</Typography>
      <Typography>正文用于承载主要阅读内容。</Typography><Typography type="secondary">辅助文本补充次要信息。</Typography><Typography code>pnpm add @polaris/ui</Typography>
    </div>
    <div v-else-if="preview.demo === 'separator-content'" class="pl-doc-separator-demo"><strong>账户信息</strong><component :is="component" v-bind="componentProps" /><strong>安全设置</strong></div>
    <div v-else-if="preview.demo === 'affix-scroll'" ref="scrollHost" class="pl-doc-scroll-demo">
      <component :is="component" v-bind="componentProps"><Button size="small">保存草稿</Button></component>
      <p v-for="index in 8" :key="index">长表单内容 {{ index }}</p>
    </div>
    <div v-else-if="preview.demo === 'anchor-scroll'" class="pl-doc-anchor-demo">
      <component :is="component" v-bind="componentProps" :container="anchorTarget" />
      <main ref="anchorHost" class="pl-doc-anchor-sections"><section id="anchor-overview"><strong>概览</strong><p>组件用途与基本原则。</p></section><section id="anchor-api"><strong>API</strong><p>Props、事件与插槽。</p></section><section id="anchor-faq"><strong>常见问题</strong><p>使用时的注意事项。</p></section></main>
    </div>
    <div v-else-if="preview.demo === 'backtop-scroll'" ref="scrollHost" class="pl-doc-scroll-demo pl-doc-backtop-demo">
      <p v-for="index in 10" :key="index">滚动内容 {{ index }}</p>
      <component :is="component" v-bind="componentProps" :target="scrollTarget" />
    </div>
    <template v-else-if="name === 'Dialog' || name === 'Sheet'">
      <Button variant="outline" size="small" @click="overlayOpen = true">{{ name === 'Dialog' ? '打开确认框' : preview.label ? `打开${preview.label}` : '查看详情' }}</Button>
      <component :is="component" v-bind="propsWithoutModel" :model-value="overlayOpen" @update:model-value="overlayOpen = Boolean($event)">
        <p>{{ name === 'Dialog' ? '操作完成后将无法恢复，请再次确认。' : '客户的联系人、合同与跟进记录。' }}</p>
        <template #footer><Button variant="outline" @click="overlayOpen = false">取消</Button><Button :variant="name === 'Dialog' ? 'danger' : 'primary'" @click="overlayOpen = false">确认</Button></template>
      </component>
    </template>
    <component v-else-if="name === 'Popover'" :is="component" v-bind="propsWithoutModel" :model-value="overlayOpen" @update:model-value="overlayOpen = Boolean($event)">
      <template #trigger><Button variant="outline" size="small">快捷设置</Button></template><strong>通知方式</strong><p>仅显示少量、即时生效的选项。</p>
    </component>
    <component v-else-if="name === 'Tooltip'" :is="component" v-bind="componentProps"><Button variant="ghost" size="small" aria-label="复制链接">复制链接</Button></component>
    <component v-else-if="name === 'DropdownMenu'" :is="component" v-bind="componentProps"><template #trigger><Button variant="outline" size="small">更多操作</Button></template></component>
    <component v-else-if="name === 'Popconfirm'" :is="component" v-bind="componentProps"><template #trigger><Button variant="danger" size="small">移除</Button></template></component>
    <component v-else-if="name === 'ButtonGroup'" :is="component" v-bind="componentProps">
      <template v-if="preview.demo === 'button-group-field'"><ButtonGroupText>https://</ButtonGroupText><Input model-value="polaris.design" aria-label="项目域名" /><Button variant="outline">复制</Button></template>
      <template v-else><Button variant="outline">撤销</Button><Button variant="outline">重做</Button><ButtonGroupSeparator /><Button variant="outline">发布</Button></template>
    </component>
    <component v-else-if="name === 'ScrollArea'" :is="component" v-bind="componentProps">
      <div v-if="preview.demo === 'scroll-area-horizontal'" class="pl-doc-scrollarea-row"><Card v-for="index in 8" :key="index" :title="`看板 ${index}`">第 {{ index }} 组指标</Card></div>
      <div v-else class="pl-doc-scrollarea-list"><div v-for="index in 18" :key="index"><span>{{ String(index).padStart(2, '0') }}</span><strong>组件能力检查记录</strong><small>{{ index % 3 === 0 ? '刚刚' : `${index} 分钟前` }}</small></div></div>
    </component>
    <div v-else-if="name === 'Sidebar'" class="pl-doc-sidebar-shell">
      <SidebarProvider :default-open="true" :width="224" :collapsed-width="54" storage-key="polaris-doc-sidebar">
        <Sidebar v-bind="componentProps">
          <SidebarHeader><div class="pl-doc-sidebar-brand"><b>P</b><strong>Polaris</strong></div></SidebarHeader>
          <SidebarSeparator />
          <SidebarContent><SidebarGroup><SidebarGroupLabel>工作台</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>
            <SidebarMenuItem><SidebarMenuButton active tooltip="概览"><b>⌂</b><span>概览</span></SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton tooltip="项目"><b>◇</b><span>项目</span><SidebarMenuBadge>12</SidebarMenuBadge></SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton tooltip="团队"><b>◎</b><span>团队</span></SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton tooltip="设置"><b>⚙</b><span>设置</span></SidebarMenuButton></SidebarMenuItem>
          </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
          <SidebarFooter><SidebarMenu><SidebarMenuItem><SidebarMenuButton tooltip="个人资料"><b>Z</b><span>周然</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset><header class="pl-doc-sidebar-toolbar"><SidebarTrigger /><strong>项目概览</strong></header><main class="pl-doc-sidebar-main"><Card title="本周进度">12 个组件已经完成验收。</Card></main></SidebarInset>
      </SidebarProvider>
    </div>
    <component v-else-if="name === 'Input' && preview.demo === 'input-addon'" :is="component" v-bind="propsWithoutModel" :model-value="model" @update:model-value="model = $event"><template #prepend>https://</template><template #suffix>.com</template></component>
    <component v-else-if="name === 'Input'" :is="component" v-bind="propsWithoutModel" :model-value="model" @update:model-value="model = $event" />
    <component v-else-if="name === 'Card'" :is="component" v-bind="componentProps">{{ preview.slot }}</component>
    <component v-else-if="name === 'Tabs'" :is="component" v-bind="propsWithoutModel" :model-value="model" @update:model-value="model = $event"><template #preview>这里是实时预览面板。</template><template #code>这里是代码面板。</template></component>
    <component v-else-if="name === 'Empty'" :is="component" v-bind="componentProps"><template #action><Button size="small">创建第一条数据</Button></template></component>
    <component v-else-if="name === 'Alert'" :is="component" v-bind="componentProps"><template #action><Button variant="ghost" size="small">查看详情</Button></template></component>
    <FormItem v-else-if="name === 'FormItem'" v-bind="componentProps"><Input placeholder="name@company.com" /></FormItem>
    <component v-else-if="name === 'Form'" :is="component" v-bind="componentProps"><FormItem label="项目名称" required><Input model-value="Polaris" /></FormItem><Button native-type="submit">创建项目</Button></component>
    <component v-else-if="name === 'PageHeader'" :is="component" v-bind="componentProps"><template #extra><Button>新建客户</Button></template></component>
    <component v-else-if="name === 'Table'" :is="component" v-bind="componentProps"><template #expand="{ row }"><strong>{{ row.name }}</strong> 由 {{ row.owner }} 维护，最近更新于 {{ row.updatedAt }}。</template></component>
    <component v-else-if="name === 'Grid'" :is="component" v-bind="componentProps"><Card title="活跃用户">12,840</Card><Card title="本月营收">¥ 128.4 万</Card><Card title="待处理">18</Card></component>
    <component v-else-if="name === 'Space'" :is="component" v-bind="componentProps"><Button>保存</Button><Button variant="outline">取消</Button></component>
    <component v-else-if="name === 'Watermark'" :is="component" v-bind="componentProps"><Card title="经营数据">本月新增客户 128 家</Card></component>
    <component v-else-if="name === 'Affix'" :is="component" v-bind="componentProps"><Button variant="outline" size="small">保存草稿</Button></component>
    <component v-else-if="hasDefaultSlot" :is="component" v-bind="componentProps" @update:model-value="model = $event">{{ preview.slot }}</component>
    <component v-else :is="component" v-bind="componentProps" @update:model-value="model = $event" />
  </div>
</template>
