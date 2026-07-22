import type { BaseComponentManifest } from '@polaris/ui/manifest'

export interface PreviewCase {
  label?: string
  props: Record<string, unknown>
  slot?: string
  /** 画布与代码共用的结构化演示类型。 */
  demo?: string
}

export interface SceneMeta {
  eyebrow: string
  title: string
  description: string
}

export interface ComponentDocExample {
  key: string
  title: string
  description: string
  code: string
  kind: 'basic' | 'gallery' | 'scenario'
  cases: PreviewCase[]
  scene?: SceneMeta
}

const options = [{ label: '设计系统', value: 'design' }, { label: '产品研发', value: 'product' }]
const rows = [
  { id: 1, name: 'Button', owner: '设计系统', status: 'Stable', updatedAt: '2026-07-12' },
  { id: 2, name: 'Input', owner: '表单平台', status: 'Stable', updatedAt: '2026-07-13' },
  { id: 3, name: 'Table', owner: '数据产品', status: 'Beta', updatedAt: '2026-07-14' },
  { id: 4, name: 'Cascader', owner: '表单平台', status: 'Stable', updatedAt: '2026-07-14' },
  { id: 5, name: 'Dialog', owner: '设计系统', status: 'Stable', updatedAt: '2026-07-15' },
  { id: 6, name: 'Tree', owner: '数据产品', status: 'Beta', updatedAt: '2026-07-15' }
]
const columns = [
  { key: 'name', title: '组件', sortable: true, fixed: 'left', minWidth: 120 },
  { key: 'owner', title: '负责团队', minWidth: 130 },
  { key: 'status', title: '状态', align: 'center', width: 100 },
  { key: 'updatedAt', title: '更新日期', sortable: true, align: 'right', minWidth: 130 }
]
const commands = [{ value: 'new', label: '新建项目', group: '建议' }, { value: 'search', label: '搜索组件', group: '建议' }]
const treeData = [{ key: 'product', title: '产品研发', children: [{ key: 'design', title: '设计系统' }, { key: 'frontend', title: '前端平台' }] }]
const transferData = [{ key: 'zhou', title: '周然' }, { key: 'lin', title: '林夕' }, { key: 'chen', title: '陈墨' }]
const imageData = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240"><rect width="100%" height="100%" fill="#e4e4e7"/><circle cx="240" cy="96" r="42" fill="#a1a1aa"/><path d="M80 210l110-90 65 56 55-40 90 74z" fill="#71717a"/></svg>')

/** 文档预览的基础数据。代码与画布都从这里读取，避免两套示例逐渐失真。 */
export const basePreviewProps: Record<string, Record<string, unknown>> = {
  Button: { variant: 'primary', size: 'medium' }, Toggle: { modelValue: true, ariaLabel: '加粗' },
  ButtonGroup: { orientation: 'horizontal', label: '文本编辑操作' },
  ToggleGroup: { modelValue: ['bold'], multiple: true, items: [{ value: 'bold', label: 'B' }, { value: 'italic', label: 'I' }, { value: 'underline', label: 'U' }] },
  Input: { modelValue: '', placeholder: '请输入内容' }, Textarea: { modelValue: '让组件文档真正反映组件能力。', rows: 3, showCount: true, maxlength: 80, clearable: true, autosize: { minRows: 3, maxRows: 6 } },
  Select: { modelValue: 'design', options, placeholder: '选择团队', searchPlaceholder: '搜索团队', emptyText: '无匹配团队', loadingText: '正在加载团队', clearAriaLabel: '清空团队', searchable: true, clearable: true }, Checkbox: { modelValue: true, label: '接收产品更新' }, RadioGroup: { modelValue: 'design', options, orientation: 'horizontal' },
  Switch: { modelValue: true, label: '自动保存', checkedText: '已开启', uncheckedText: '已关闭' }, Slider: { modelValue: 42, showValue: true, showTooltip: true }, InputOtp: { modelValue: '2486', length: 6, separator: '-', separatorEvery: 3 },
  FormItem: { label: '项目名称', required: true }, Badge: { variant: 'soft', color: 'success' }, Avatar: { fallback: 'P', size: 'large' },
  Card: { title: '设计系统', description: '一致、可组合、可预测。', hoverable: true, loading: false }, Table: { columns, data: rows, rowKey: 'id', selectable: true, selectedKeys: [2], stripe: true, bordered: true }, Skeleton: { width: '180px', height: '14px', rows: 3, animated: true },
  Progress: { value: 72, showValue: true, label: '完成度', status: 'success' }, Separator: { orientation: 'horizontal' }, Breadcrumb: { items: [{ label: '工作台', href: '#' }, { label: '组件' }], separator: '/' },
  Pagination: { modelValue: 2, total: 128, pageSize: 10, showTotal: true, showJumper: true, showPageSize: true, ariaLabel: '分页', totalText: '共 {total} 条', pageSizeText: '{size} 条/页', jumperText: '前往', pageUnit: '页', prevAriaLabel: '上一页', nextAriaLabel: '下一页' }, Tabs: { modelValue: 'preview', items: [{ value: 'preview', label: '预览' }, { value: 'code', label: '代码' }], variant: 'line', closable: false, addable: false },
  Alert: { title: '更新成功', description: '全部配置已经同步。', status: 'success', closable: true, showIcon: true }, Empty: { description: '还没有数据', imageSize: 64 }, Loading: { text: '正在加载', size: 'medium' },
  Toast: { modelValue: true, title: '已保存', description: '更改已经同步。', status: 'success', duration: 0 }, Dialog: { modelValue: false, title: '确认操作' },
  Sheet: { modelValue: false, title: '组件详情', description: '从侧边进入的辅助任务面板。' }, Popover: { modelValue: false, width: '240px' }, Tooltip: { content: '查看组件说明', delay: 0 },
  DropdownMenu: { items: [{ key: 'edit', label: '编辑' }, { key: 'archive', label: '归档' }, { key: 'delete', label: '删除', danger: true }] }, Command: { items: commands, placeholder: '搜索页面或命令', emptyText: '无匹配结果', ariaLabel: '搜索页面或命令' },
  Accordion: { items: [{ value: 'one', title: '基础配置', content: '在这里配置组件行为。' }, { value: 'two', title: '高级配置', content: '高级选项按需展开。' }] },
  Collapsible: { modelValue: true, title: '高级选项' }, Tag: { variant: 'soft', color: 'info', dot: true }, PageHeader: { title: '客户列表', subtitle: '管理全部企业客户' },
  Affix: { offsetTop: 16 }, Anchor: { items: [{ title: '基础用法', href: '#basic' }, { title: 'API', href: '#api' }] },
  AutoComplete: { modelValue: 'Sh', options: ['Shanghai', 'Shenzhen', 'Shijiazhuang'], placeholder: '输入城市', clearable: true }, BackTop: { visibilityHeight: 0 },
  Calendar: { modelValue: '2026-07-15', fullscreen: false, previousAriaLabel: '上个月', nextAriaLabel: '下个月' }, Carousel: { modelValue: 0, items: [{ title: '统一令牌', description: '让产品视觉保持一致' }, { title: '完整组件', description: '覆盖常见企业场景' }], previousAriaLabel: '上一张', nextAriaLabel: '下一张', slideAriaLabel: '第 {index} 张' },
  Cascader: { modelValue: ['cn', 'sh'], options: [{ label: '中国', value: 'cn', children: [{ label: '上海', value: 'sh' }, { label: '深圳', value: 'sz' }] }], placeholder: '选择地区', emptyText: '无匹配地区', searchable: true, clearable: true, showPath: true },
  ColorPicker: { modelValue: '#18181b', showText: true }, Comment: { author: '周然', datetime: '刚刚', content: '文档示例已经补充完整。' },
  DatePicker: { modelValue: '2026-07-15', min: '2026-01-01' }, Descriptions: { title: '客户信息', bordered: true, items: [{ label: '客户名称', value: '星云科技' }, { label: '状态', value: '合作中' }, { label: '负责人', value: '周然' }, { label: '更新时间', value: '今天' }] },
  Form: { model: { name: 'Polaris' }, layout: 'vertical' }, Grid: { columns: 3, gap: 12 }, Image: { src: imageData, alt: '产品功能示意图', width: 320, height: 160 },
  InputNumber: { modelValue: 12, min: 1, max: 100 }, InputTag: { modelValue: ['Vue 3', 'TypeScript'], placeholder: '输入标签后按回车', maxTags: 5 }, Link: { href: '#', status: 'primary', underline: true },
  List: { data: [{ title: '设计系统升级', description: '补齐基础组件与文档示例', extra: '进行中' }, { title: '主题令牌', description: '统一明暗主题', extra: '已完成' }] },
  Mention: { modelValue: '@周然 请确认发布计划', options: [{ label: '周然', value: 'zhou' }, { label: '林夕', value: 'lin' }] },
  Menu: { modelValue: 'components', items: [{ key: 'guide', label: '指南' }, { key: 'components', label: '组件' }, { key: 'tokens', label: '设计令牌' }] },
  Notification: { modelValue: true, title: '导出完成', description: '文件已准备好。', status: 'success' }, OverflowList: { items: ['Vue 3', 'TypeScript', 'VitePress', 'Reka UI', 'Tokens'], max: 3 },
  Popconfirm: { title: '删除这条记录？', description: '删除后不可恢复。', okText: '确认删除', cancelText: '取消', processingText: '删除中', danger: true }, Rate: { modelValue: 4 }, Result: { status: 'success', title: '提交成功', subtitle: '你可以继续处理其他任务。' },
  Space: { direction: 'horizontal', size: 'medium', wrap: true }, Statistic: { title: '月活跃用户', value: 12840, suffix: ' 人', trend: 'up' },
  Steps: { modelValue: 2, changeable: true, items: [{ title: '填写信息', description: '基础资料' }, { title: '验证配置', description: '检查必填项' }, { title: '完成', description: '发布上线' }] },
  TimePicker: { modelValue: '14:30', min: '09:00', max: '18:00' }, Timeline: { items: [{ title: '创建项目', time: '09:30', status: 'success' }, { title: '完成评审', time: '11:20', status: 'success' }, { title: '等待发布', time: '14:00' }] },
  Transfer: { modelValue: ['lin'], data: transferData, titles: ['候选成员', '已授权成员'] }, Tree: { data: treeData, modelValue: ['design'], checkable: true, defaultExpandAll: true, showLine: true }, TreeSelect: { data: treeData, modelValue: 'design', placeholder: '选择部门', searchable: true, clearable: true },
  Typography: { heading: 2, type: 'primary' }, Upload: { type: 'dropzone', accept: 'image/*', maxSize: 5242880, buttonText: '选择或拖拽图片', tip: 'PNG/JPG，不超过 5 MB' }, Watermark: { content: '内部资料', gap: 100 }
  , RangeCalendar: { modelValue: { start: '2026-07-12', end: '2026-07-18' }, numberOfMonths: 2, calendarLabel: '项目周期', previousLabel: '上个月', nextLabel: '下个月' }
  , ScrollArea: { height: 240, width: 360, bordered: true, type: 'hover', orientation: 'vertical', radius: 'large' }
  , Sidebar: { side: 'left', variant: 'sidebar', collapsible: 'icon', label: '工作台导航' }
  , Shimmer: { duration: 1800, spread: 'calc(3ch + 32px)' }
}

const slotText: Record<string, string> = {
  Button: '保存更改', Toggle: 'B', Badge: 'Stable', Card: '72 个基础组件', Alert: '所有更改已经同步。',
  Collapsible: '仅在需要时展示高级设置。', Tag: '设计系统', Affix: '固定操作', Link: '阅读使用指南',
  Typography: '账户概览', Watermark: '客户经营数据', Space: '操作组合', Grid: '栅格内容', Form: '项目表单',
  ButtonGroup: '组合操作', ScrollArea: '可滚动内容', Shimmer: '正在生成设计稿…'
}

const sceneCopy: Record<string, [string, string, string?]> = {
  ButtonGroup: ['表格批量操作', '将导出、归档与更多操作组织为一个连续操作区。'],
  RangeCalendar: ['项目排期', '在双月视图中选择项目的开始和结束日期。'],
  ScrollArea: ['活动记录', '在固定高度区域浏览长列表，同时保持页面布局稳定。'],
  Sidebar: ['应用工作台', '以可折叠导航组织项目、团队和系统设置。'],
  Shimmer: ['智能生成', '用尊重减弱动画偏好的微光文字反馈生成状态。', '正在生成设计稿…'],
  Button: ['订单确认', '提交订单并在请求期间阻止重复操作。', '提交订单'], Toggle: ['富文本工具栏', '切换当前文字的加粗格式。', 'B'],
  ToggleGroup: ['内容视图', '在网格视图和列表视图之间快速切换。'], Input: ['创建项目', '录入项目名称并给出明确的输入提示。'],
  Textarea: ['工单说明', '填写问题详情，同时限制长度并展示剩余容量。'], Select: ['成员分组', '从标准候选项中选择负责团队。'],
  Checkbox: ['服务协议', '提交注册前明确确认协议状态。'], RadioGroup: ['发布策略', '并列比较并选择唯一的发布策略。'],
  Switch: ['通知设置', '即时开启或关闭异常告警通知。'], Slider: ['告警阈值', '在连续范围内调整 CPU 告警阈值。'],
  InputOtp: ['安全验证', '输入短信动态验证码完成二次验证。'], FormItem: ['账号资料', '把标签、必填状态和校验反馈组织在一起。'],
  Badge: ['服务状态', '在资源列表中快速识别运行状态。', '运行中'], Avatar: ['协作者', '在任务记录中识别负责人。'],
  Card: ['套餐概览', '聚合套餐信息与下一步操作。', '专业版 · 12 位成员'], Table: ['成员管理', '比较成员、角色与当前状态。'],
  Skeleton: ['列表首屏', '在数据返回前保持内容结构稳定。'], Progress: ['文件上传', '持续反馈可量化的上传进度。'],
  Separator: ['设置分组', '在相邻设置区域之间建立清晰边界。'], Breadcrumb: ['订单详情', '帮助用户理解当前页面的信息层级。'],
  Pagination: ['客户列表', '在大量客户数据中按页导航。'], Tabs: ['账号设置', '在并列设置面板之间切换。'],
  Alert: ['发布风险', '在页面内容中持续展示需要处理的风险。', '生产环境仍有 2 项检查未通过。'], Empty: ['筛选结果', '解释为什么没有数据并给出下一步。'],
  Loading: ['同步任务', '为无法估算时长的局部任务提供反馈。'], Toast: ['保存反馈', '在不中断任务的情况下反馈保存结果。'],
  Dialog: ['删除项目', '在执行高风险操作前要求用户再次确认。'], Sheet: ['客户详情', '不离开列表即可查看和编辑辅助信息。'],
  Popover: ['快捷设置', '围绕触发器调整少量即时选项。'], Tooltip: ['图标说明', '为没有文字的紧凑操作补充说明。'],
  DropdownMenu: ['更多操作', '收纳低频的编辑、归档和删除操作。'], Command: ['全局搜索', '通过关键词快速跳转页面或执行命令。'],
  Accordion: ['常见问题', '按需展开答案，降低长页面的信息密度。'], Collapsible: ['高级设置', '默认收起非必要配置，需要时再展开。'],
  Tag: ['客户标签', '使用语义标签标记客户分类。', '重点客户'], PageHeader: ['客户管理', '统一承载页面标题、说明和主要操作。'],
  Affix: ['长表单操作', '滚动时让保存操作保持可见。', '保存草稿'], Anchor: ['文档目录', '在长内容页面中快速定位章节。'],
  AutoComplete: ['城市搜索', '输入部分关键词后快速选择标准城市名。'], BackTop: ['长列表浏览', '浏览深层内容后快速回到页面顶部。'],
  Calendar: ['排期日历', '在月视图中查看并选择发布日期。'], Carousel: ['产品引导', '逐页介绍首次使用时的关键能力。'],
  Cascader: ['地区选择', '按照国家、省市层级选择服务区域。'], ColorPicker: ['品牌设置', '选择品牌主色并同步显示标准色值。'],
  Comment: ['评审讨论', '展示评审人的意见、时间与后续操作。'], DatePicker: ['预约日期', '在业务允许的日期范围内选择服务时间。'],
  Descriptions: ['客户档案', '以稳定字段结构展示客户详情。'], Form: ['创建成员', '组织输入、校验、提交与重置行为。'],
  Grid: ['数据看板', '用响应式栅格排列多个指标卡片。'], Image: ['商品详情', '展示具有替代文本和固定尺寸的产品图。'],
  InputNumber: ['购买席位', '通过输入或步进精确调整席位数量。'], InputTag: ['技能标签', '录入并管理一组可移除的短文本。'],
  Link: ['帮助入口', '导航到相关指南而不触发即时操作。', '阅读部署指南'], List: ['项目动态', '纵向展示同类任务的摘要和状态。'],
  Mention: ['协作评论', '在评论中通过 @ 快速通知相关成员。'], Menu: ['后台导航', '组织产品内稳定的一级导航入口。'],
  Notification: ['导出任务', '持续展示需要关注的异步任务结果。'], OverflowList: ['技术标签', '空间不足时折叠次要标签并保留总量线索。'],
  Popconfirm: ['移除成员', '在触发器附近确认轻量风险操作。'], Rate: ['服务评价', '用星级快速反馈本次服务体验。'],
  Result: ['提交结果', '总结完整任务的结果并提供后续方向。'], Space: ['表单操作', '保持保存与取消操作之间的一致间距。'],
  Statistic: ['经营指标', '突出展示核心数值及环比趋势。'], Steps: ['企业认证', '明确多步骤任务的进度和当前位置。'],
  TimePicker: ['会议时间', '只允许选择工作时间内的会议时段。'], Timeline: ['审批记录', '按时间顺序展示每一次状态变化。'],
  Transfer: ['权限成员', '在候选和已授权成员之间批量移动。'], Tree: ['组织架构', '浏览并勾选具有父子关系的部门。'],
  TreeSelect: ['归属部门', '在紧凑下拉控件中选择组织节点。'], Typography: ['详情标题', '用一致层级组织标题、正文和辅助信息。', '账户概览'],
  Upload: ['合同附件', '通过拖拽上传并限制文件类型和大小。'], Watermark: ['敏感报表', '在内部数据上持续覆盖可追溯标识。', '客户经营数据']
}

const sceneOverrides: Record<string, Record<string, unknown>> = {
  RangeCalendar: { modelValue: { start: '2026-08-03', end: '2026-08-14' }, numberOfMonths: 2, maximumDays: 21 },
  ScrollArea: { height: 220, width: 420, type: 'always', bordered: true },
  Sidebar: { variant: 'inset', collapsible: 'icon' },
  Shimmer: { duration: 1400, color: '#7c3aed' },
  Button: { block: true, loading: false }, ToggleGroup: { modelValue: 'grid', multiple: false, items: [{ value: 'grid', label: '网格' }, { value: 'list', label: '列表' }] },
  Textarea: { modelValue: '登录后无法进入项目控制台，页面提示权限不足。', rows: 4, maxlength: 120, showCount: true }, Checkbox: { modelValue: false, label: '我已阅读并同意服务协议' },
  RadioGroup: { modelValue: 'gray', options: [{ label: '灰度发布', value: 'gray' }, { label: '全量发布', value: 'full' }] }, Switch: { modelValue: true, label: '接收异常告警' },
  Slider: { modelValue: 80, min: 50, max: 100, step: 5, showValue: true }, FormItem: { label: '企业邮箱', required: true, error: '请输入有效的企业邮箱' },
  Badge: { variant: 'soft', color: 'success' }, Progress: { value: 68, label: '合同.pdf', showValue: true }, Alert: { status: 'warning', title: '发布前检查' },
  Empty: { description: '没有符合当前筛选条件的客户' }, Loading: { text: '正在同步 2,418 条客户数据' }, Dialog: { title: '删除项目？', closeOnOverlay: false },
  Sheet: { title: '客户详情', description: '星云科技 · 重点客户' }, Popover: { width: '280px' }, Tooltip: { content: '复制项目链接', placement: 'top', delay: 0 },
  Calendar: { modelValue: '2026-08-08', fullscreen: true }, DatePicker: { modelValue: '2026-08-08', min: '2026-08-01', max: '2026-08-31' },
  InputNumber: { modelValue: 24, min: 1, max: 100, step: 1 }, Rate: { modelValue: 4.5, allowHalf: true }, Result: { status: 'success', title: '企业认证已提交', subtitle: '预计 1 个工作日内完成审核。' },
  Statistic: { title: '本月营收', value: 128.4, prefix: '¥', suffix: ' 万', precision: 1, trend: 'up' }, TimePicker: { modelValue: '15:30', min: '09:00', max: '18:00' },
  Upload: { type: 'dropzone', accept: '.pdf,.doc,.docx', maxSize: 10485760, buttonText: '选择或拖拽合同', tip: 'PDF/DOCX，不超过 10 MB' }, Watermark: { content: '星云科技 · 内部资料', gap: 96, rotate: -18 }
}

const modelNames: Record<string, string> = { Checkbox: 'accepted', Switch: 'enabled', Slider: 'threshold', InputOtp: 'code', Rate: 'score', Pagination: 'page', Tabs: 'tab', Calendar: 'date', RangeCalendar: 'range', DatePicker: 'date', TimePicker: 'time', Transfer: 'members', Tree: 'checkedKeys', TreeSelect: 'department', InputTag: 'tags', InputNumber: 'count', ColorPicker: 'color', Dialog: 'open', Sheet: 'open', Popover: 'open', Toast: 'visible', Notification: 'visible' }
const toKebab = (value: string) => value.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)
const escapeText = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

function attrsFor(name: string, values: Record<string, unknown>) {
  return Object.entries(values).map(([key, value]) => {
    const attr = toKebab(key)
    if (key === 'modelValue') return `v-model="${modelNames[name] ?? 'value'}"`
    if (Array.isArray(value) || (value && typeof value === 'object')) return `:${attr}='${JSON.stringify(value).replace(/'/g, '&apos;')}'`
    if (typeof value === 'boolean') return value ? attr : `:${attr}="false"`
    if (typeof value === 'number') return `:${attr}="${value}"`
    if (value == null) return ''
    return `${attr}="${escapeText(String(value))}"`
  }).filter(Boolean).join(' ')
}

function componentMarkup(name: string, preview: PreviewCase) {
  const attrs = attrsFor(name, preview.props)
  const content = preview.slot ?? slotText[name]
  if (name === 'Input' && preview.demo === 'input-addon') return `<Input ${attrs}>\n  <template #prepend>https://</template>\n  <template #suffix>.com</template>\n</Input>`
  if (name === 'Input') return `<Input ${attrs} />`
  if (name === 'ButtonGroup') return preview.demo === 'button-group-field'
    ? `<ButtonGroup ${attrs}><ButtonGroupText>https://</ButtonGroupText><Input v-model="domain" aria-label="项目域名" /><Button variant="outline">复制</Button></ButtonGroup>`
    : `<ButtonGroup ${attrs}><Button variant="outline">撤销</Button><Button variant="outline">重做</Button><ButtonGroupSeparator /><Button variant="outline">发布</Button></ButtonGroup>`
  if (name === 'ScrollArea') return `<ScrollArea ${attrs}>
  <div v-for="item in activities" :key="item.id" class="activity-item">{{ item.title }}</div>
</ScrollArea>`
  if (name === 'Sidebar') return `<SidebarProvider>
  <Sidebar ${attrs}>
    <SidebarHeader><strong>Polaris</strong></SidebarHeader>
    <SidebarContent><SidebarGroup><SidebarGroupLabel>工作台</SidebarGroupLabel><SidebarMenu><SidebarMenuItem><SidebarMenuButton active>概览</SidebarMenuButton></SidebarMenuItem><SidebarMenuItem><SidebarMenuButton>项目</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarGroup></SidebarContent>
  </Sidebar>
  <SidebarInset><SidebarTrigger /><main>工作台内容</main></SidebarInset>
</SidebarProvider>`
  if (preview.demo === 'card-basic') return `<Card ${attrs}>${content ?? '卡片内容'}</Card>`
  if (preview.demo === 'typography-system') return `<div class="type-scale">
  <Typography :heading="1">页面标题</Typography>
  <Typography :heading="2">区块标题</Typography>
  <Typography>正文用于承载主要阅读内容。</Typography>
  <Typography type="secondary">辅助文本补充次要信息。</Typography>
  <Typography code>pnpm add @polaris/ui</Typography>
</div>`
  if (preview.demo === 'grid-cards') return `<Grid ${attrs}>
  <Card title="活跃用户">12,840</Card>
  <Card title="本月营收">¥ 128.4 万</Card>
  <Card title="待处理">18</Card>
</Grid>`
  if (preview.demo === 'space-actions') return `<Space ${attrs}><Button>保存</Button><Button variant="outline">取消</Button></Space>`
  if (preview.demo === 'separator-content') return `<div>账户信息<Separator ${attrs} />安全设置</div>`
  if (preview.demo === 'affix-scroll') return `<div class="scroll-container">
  <Affix ${attrs}><Button>保存草稿</Button></Affix>
  <div class="long-content">滚动容器内容</div>
</div>`
  if (preview.demo === 'anchor-scroll') return `<div class="anchor-demo">
  <Anchor ${attrs} :container="() => scrollContainer" />
  <main ref="scrollContainer" class="scroll-container"><section id="anchor-overview">概览</section><section id="anchor-api">API</section><section id="anchor-faq">常见问题</section></main>
</div>`
  if (preview.demo === 'backtop-scroll') return `<div ref="scrollContainer" class="scroll-container">
  <p v-for="index in 10" :key="index">滚动内容 {{ index }}</p>
  <BackTop ${attrs} :target="() => scrollContainer" />
</div>`
  if (preview.demo === 'feedback-trigger') {
    const feedbackAttrs = attrsFor(name, Object.fromEntries(Object.entries(preview.props).filter(([key]) => key !== 'modelValue')))
    const feedback = name === 'Alert' ? `<Alert v-if="visible" ${feedbackAttrs} />` : `<${name} v-model="visible" ${feedbackAttrs} />`
    return `<Button @click="visible = true">显示${name === 'Toast' ? '消息' : name === 'Notification' ? '通知' : '提示'}</Button>\n${feedback}`
  }
  const openers: Record<string, string> = {
    Card: `<Card ${attrs}>${content ?? '卡片内容'}</Card>`,
    Tabs: `<Tabs ${attrs}>\n  <template #preview>实时预览面板</template>\n  <template #code>代码面板</template>\n</Tabs>`,
    Empty: `<Empty ${attrs}>\n  <template #action><Button>创建第一条数据</Button></template>\n</Empty>`,
    Alert: `<Alert ${attrs}>\n  <template #action><Button variant="ghost">查看详情</Button></template>\n</Alert>`,
    Dialog: `<Button @click="open = true">打开确认框</Button>\n<Dialog ${attrs}>\n  <p>操作完成后将无法恢复，请再次确认。</p>\n  <template #footer><Button variant="outline">取消</Button><Button variant="danger">确认</Button></template>\n</Dialog>`,
    Sheet: `<Button variant="outline" @click="open = true">查看详情</Button>\n<Sheet ${attrs}>客户的联系人、合同与跟进记录</Sheet>`,
    Popover: `<Popover ${attrs}>\n  <template #trigger><Button variant="outline">快捷设置</Button></template>\n  少量、即时生效的设置项\n</Popover>`,
    Tooltip: `<Tooltip ${attrs}><Button variant="ghost" aria-label="复制链接">复制</Button></Tooltip>`,
    DropdownMenu: `<DropdownMenu ${attrs}>\n  <template #trigger><Button variant="outline">更多操作</Button></template>\n</DropdownMenu>`,
    Popconfirm: `<Popconfirm ${attrs}>\n  <template #trigger><Button variant="danger">移除</Button></template>\n</Popconfirm>`,
    FormItem: `<FormItem ${attrs}><Input v-model="email" placeholder="name@company.com" /></FormItem>`,
    Form: `<Form ${attrs}>\n  <FormItem label="项目名称" required><Input v-model="form.name" /></FormItem>\n  <Button native-type="submit">创建项目</Button>\n</Form>`,
    PageHeader: `<PageHeader ${attrs}><template #extra><Button>新建客户</Button></template></PageHeader>`,
    Grid: `<Grid ${attrs}>\n  <Card title="活跃用户">12,840</Card>\n  <Card title="本月营收">¥ 128.4 万</Card>\n  <Card title="待处理">18</Card>\n</Grid>`,
    Space: `<Space ${attrs}><Button>保存</Button><Button variant="outline">取消</Button></Space>`,
    Affix: `<Affix ${attrs}><Button variant="outline" size="small">保存草稿</Button></Affix>`,
    Watermark: `<Watermark ${attrs}><Card title="经营数据">本月新增客户 128 家</Card></Watermark>`,
    Table: `<Table ${attrs}>\n  <template #expand="{ row }"><strong>{{ row.name }}</strong> 由 {{ row.owner }} 维护，最近更新于 {{ row.updatedAt }}。</template>\n</Table>`
  }
  if (openers[name]) return openers[name]
  return `<${name}${attrs ? ` ${attrs}` : ''}>${content ?? ''}</${name}>`
}

function codeForCases(name: string, cases: PreviewCase[]) {
  if (cases.length === 1) return componentMarkup(name, cases[0])
  return `<div class="demo-grid">\n${cases.map((item) => `  <!-- ${item.label} -->\n  ${componentMarkup(name, item).replace(/\n/g, '\n  ')}`).join('\n')}\n</div>`
}

function unionValues(type: string) {
  return [...type.matchAll(/'([^']+)'/g)].map((match) => match[1])
}

function variationCases(manifest: BaseComponentManifest, base: Record<string, unknown>, slot?: string): PreviewCase[] {
  if (manifest.category === 'form' && manifest.props.variant && manifest.props.size && manifest.props.radius) {
    return [
      ...['small', 'medium', 'large'].map(size => ({ label: `size: ${size}`, props: { ...base, size }, slot })),
      ...['outline', 'filled', 'underlined', 'borderless'].map(variant => ({ label: `variant: ${variant}`, props: { ...base, variant }, slot })),
      { label: 'radius: full', props: { ...base, radius: 'full' }, slot }
    ]
  }
  const preferred = ['variant', 'status', 'size', 'shape', 'orientation', 'direction', 'layout', 'side', 'mode', 'placement', 'align', 'type', 'padding', 'fit', 'trend']
  for (const key of preferred) {
    const spec = manifest.props[key]
    if (!spec) continue
    const values = unionValues(spec.type).slice(0, 4)
    if (values.length > 1) return values.map((value) => ({ label: `${key}: ${value}`, props: { ...base, [key]: value }, slot }))
  }
  const boolKey = Object.entries(manifest.props).find(([key, spec]) => key !== 'modelValue' && spec.type === 'boolean')?.[0]
  if (boolKey === 'multiple') return [
    { label: '单选模式', props: { ...base, modelValue: 'bold', multiple: false }, slot },
    { label: '多选模式', props: { ...base, modelValue: ['bold', 'italic'], multiple: true }, slot }
  ]
  if (boolKey) return [{ label: `默认 ${boolKey}`, props: { ...base, [boolKey]: false }, slot }, { label: `启用 ${boolKey}`, props: { ...base, [boolKey]: true }, slot }]
  const numberKey = Object.entries(manifest.props).find(([key, spec]) => key !== 'modelValue' && spec.type === 'number')?.[0]
  if (numberKey) return [24, 72, 100].map((value) => ({ label: `${numberKey}: ${value}`, props: { ...base, [numberKey]: value }, slot }))
  const arrayKey = Object.keys(base).find((key) => Array.isArray(base[key]) && (base[key] as unknown[]).length > 1)
  if (arrayKey) {
    const values = base[arrayKey] as unknown[]
    return [
      { label: '紧凑数据', props: { ...base, [arrayKey]: values.slice(0, 1) }, slot },
      { label: '完整数据', props: { ...base, [arrayKey]: values }, slot }
    ]
  }
  const firstKey = Object.keys(manifest.props)[0]
  if (firstKey && manifest.props[firstKey].type === 'string') return [
    { label: '简短内容', props: { ...base, [firstKey]: '默认内容' }, slot },
    { label: '完整内容', props: { ...base, [firstKey]: '用于真实界面的完整内容示例' }, slot }
  ]
  return [{ label: '默认内容', props: base, slot }, { label: '组合内容', props: base, slot: `${slot ?? manifest.title} · 组合示例` }]
}

function stateCases(manifest: BaseComponentManifest, base: Record<string, unknown>, slot?: string): PreviewCase[] {
  const cases: PreviewCase[] = [{ label: '正常', props: base, slot }]
  if (manifest.props.loading) cases.push({ label: '加载中', props: { ...base, loading: true }, slot })
  if (manifest.props.disabled) cases.push({ label: '禁用', props: { ...base, disabled: true }, slot })
  if (manifest.props.readonly) cases.push({ label: '只读', props: { ...base, readonly: true }, slot })
  if (manifest.props.error) cases.push({ label: '校验错误', props: { ...base, error: '当前内容不符合要求' }, slot })
  if (manifest.name === 'Checkbox' && manifest.props.indeterminate) cases.push({ label: '部分选中', props: { ...base, modelValue: false, indeterminate: true }, slot })
  return cases
}

/**
 * 不用随机抽取某个 prop 伪造“变体”。重点组件在这里显式编排能力矩阵，
 * 画布和代码则共享同一个 PreviewCase，避免再次失真。
 */
function curatedCases(name: string, base: Record<string, unknown>, slot?: string) {
  const basic: PreviewCase = { props: base, slot }
  const map: Record<string, { basic?: PreviewCase; variants?: PreviewCase[] }> = {
    ButtonGroup: { basic: { props: base }, variants: [
      { label: '关联操作', props: base }, { label: '垂直排列', props: { ...base, orientation: 'vertical', label: '段落对齐' } },
      { label: '输入附件', props: { ...base, label: '项目域名' }, demo: 'button-group-field' }, { label: '整组禁用', props: { ...base, disabled: true } }
    ] },
    RangeCalendar: { basic: { props: base }, variants: [
      { label: '双月范围', props: base }, { label: '单月范围', props: { ...base, numberOfMonths: 1 } },
      { label: '最多 7 天', props: { ...base, maximumDays: 7, modelValue: { start: '2026-07-12', end: '2026-07-18' } } },
      { label: '分页导航', props: { ...base, pagedNavigation: true } }
    ] },
    ScrollArea: { basic: { props: base }, variants: [
      { label: '悬浮显示', props: base }, { label: '始终显示', props: { ...base, type: 'always' } },
      { label: '横向滚动', props: { ...base, width: 420, height: 130, orientation: 'horizontal' }, demo: 'scroll-area-horizontal' },
      { label: '双向滚动', props: { ...base, width: 420, height: 180, orientation: 'both', type: 'always' }, demo: 'scroll-area-horizontal' }
    ] },
    Sidebar: { basic: { props: base }, variants: [
      { label: '图标折叠', props: base }, { label: '浮动侧栏', props: { ...base, variant: 'floating' } },
      { label: '内嵌布局', props: { ...base, variant: 'inset' } }, { label: '右侧导航', props: { ...base, side: 'right' } }
    ] },
    Shimmer: { basic: { props: base, slot: '正在生成设计稿…' }, variants: [
      { label: '默认', props: base, slot: '正在生成设计稿…' }, { label: '只播放一次', props: { ...base, once: true }, slot: '新功能已上线' },
      { label: '反向', props: { ...base, reverse: true }, slot: '同步进行中…' }, { label: '自定义颜色', props: { ...base, color: '#7c3aed', duration: 1200 }, slot: 'AI 正在分析…' }
    ] },
    Input: { basic: { props: base, demo: 'input-basic' }, variants: [
      { label: '小尺寸', props: { ...base, size: 'small', placeholder: '小尺寸' }, demo: 'input-basic' },
      { label: '默认尺寸', props: { ...base, size: 'medium', placeholder: '默认尺寸' }, demo: 'input-basic' },
      { label: '大尺寸', props: { ...base, size: 'large', placeholder: '大尺寸' }, demo: 'input-basic' },
      { label: '填充外观', props: { ...base, variant: 'filled', placeholder: '填充外观' }, demo: 'input-basic' },
      { label: '下划线外观', props: { ...base, variant: 'underlined', placeholder: '下划线外观' }, demo: 'input-basic' },
      { label: '无边框外观', props: { ...base, variant: 'borderless', placeholder: '无边框外观' }, demo: 'input-basic' },
      { label: '全圆角', props: { ...base, radius: 'full', placeholder: '全圆角' }, demo: 'input-basic' },
      { label: '清空与计数', props: { ...base, modelValue: 'polaris.design', clearable: true, maxlength: 24, showCount: true }, demo: 'input-basic' },
      { label: '前后缀', props: { ...base, modelValue: 'polaris', placeholder: '项目域名' }, demo: 'input-addon' }
    ] },
    Switch: { variants: [
      { label: '默认', props: base }, { label: '加载中', props: { ...base, loading: true } },
      { label: '自定义颜色', props: { ...base, checkedColor: '#7c3aed', uncheckedColor: '#cbd5e1' } },
      { label: '自定义值', props: { ...base, modelValue: 'enabled', activeValue: 'enabled', inactiveValue: 'disabled' } }
    ] },
    Slider: { basic: { props: { ...base, width: 480 } }, variants: [
      { label: '范围选择', props: { ...base, modelValue: [25, 75], range: true, width: 420 } },
      { label: '无文字提示', props: { ...base, showTooltip: false, showValue: false, width: 420 } },
      { label: '分段标记', props: { ...base, marks: { 0: '0', 50: '50', 100: '100' }, showMarks: true, width: 420 } }
    ] },
    Form: { variants: ['top', 'left', 'right'].map(position => ({ label: `label: ${position}`, props: { ...base, labelPosition: position, labelWidth: 92 }, demo: 'form-layout' })) },
    Cascader: { variants: [
      { label: '完整路径', props: base }, { label: '只显示末级', props: { ...base, showPath: false } },
      { label: '中间层可选', props: { ...base, modelValue: [], changeOnSelect: true } }, { label: '填充外观', props: { ...base, variant: 'filled' } },
      { label: '小尺寸', props: { ...base, size: 'small' } }, { label: '大尺寸与全圆角', props: { ...base, size: 'large', radius: 'full' } }
    ] },
    TreeSelect: { variants: [
      { label: '可搜索清空', props: base }, { label: '未选择', props: { ...base, modelValue: '' } }, { label: '填充外观', props: { ...base, variant: 'filled' } },
      { label: '小尺寸', props: { ...base, size: 'small' } }, { label: '大尺寸与全圆角', props: { ...base, size: 'large', radius: 'full' } }
    ] },
    Upload: { variants: [
      ...['button', 'dropzone', 'picture-card'].map(type => ({ label: type, props: { ...base, type, buttonText: type === 'button' ? '选择文件' : type === 'dropzone' ? '选择或拖拽文件' : undefined, tip: type === 'dropzone' ? '支持 PNG/JPG，不超过 5 MB' : undefined } })),
      { label: '填充边框', props: { ...base, variant: 'filled' } }, { label: '大尺寸圆角', props: { ...base, size: 'large', radius: 'large' } }
    ] },
    Badge: { variants: ['solid', 'soft', 'outline'].flatMap(variant => ['success', 'warning', 'danger'].map(color => ({ label: `${variant} × ${color}`, props: { variant, color }, slot: color }))) },
    Tag: { variants: ['solid', 'soft', 'outline'].flatMap(variant => ['primary', 'success', 'warning'].map(color => ({ label: `${variant} × ${color}`, props: { variant, color, dot: true }, slot: '标签' }))) },
    Table: { basic: { props: base, demo: 'table-rich' }, variants: [
      { label: '斑马纹与选择', props: base }, { label: '紧凑尺寸', props: { ...base, size: 'small' } },
      { label: '粘性表头', props: { ...base, stickyHeader: true, maxHeight: 220 } }, { label: '可展开行', props: { ...base, expandable: true, expandedKeys: [2] } }, { label: '加载状态', props: { ...base, loading: true } }
    ] },
    Calendar: { basic: { props: { ...base, fullscreen: true } }, variants: [{ label: '卡片日历', props: { ...base, fullscreen: false } }, { label: '通栏日历', props: { ...base, fullscreen: true } }] },
    Carousel: { variants: [{ label: '默认轮播', props: base }, { label: '自动播放', props: { ...base, autoplay: true } }] },
    Descriptions: { variants: [
      { label: '无边框', props: { ...base, bordered: false } }, { label: '有边框', props: base },
      { label: '垂直标签', props: { ...base, layout: 'vertical' } }, { label: '大尺寸', props: { ...base, size: 'large' } }
    ] },
    Tree: { variants: [
      { label: '展开且可勾选', props: base }, { label: '默认收起', props: { ...base, defaultExpandAll: false } }, { label: '层级连线', props: { ...base, showLine: true } }
    ] },
    Typography: { basic: { props: {}, demo: 'typography-system' }, variants: [1, 2, 3, 4].map(heading => ({ label: `H${heading}`, props: { heading }, slot: `${heading} 级标题` })) },
    Watermark: { variants: [{ label: '文字水印', props: base, slot }, { label: '高密度', props: { ...base, gap: 72, opacity: .18 }, slot }, { label: '自定义颜色', props: { ...base, color: '#dc2626', rotate: -24 }, slot }] },
    Breadcrumb: { variants: [
      { label: '常规层级', props: { ...base, items: [{ label: '工作台', href: '#' }, { label: '客户', href: '#' }, { label: '星云科技' }] } },
      { label: '长层级折叠', props: { ...base, items: [{ label: '工作台', href: '#' }, { label: '客户', href: '#' }, { label: '华东区', href: '#' }, { label: '上海', href: '#' }, { label: '星云科技' }], maxItems: 4 } }
    ] },
    Tabs: { basic: { props: { ...base, closable: false, addable: false, variant: 'line' } }, variants: [
      { label: '线性', props: { ...base, variant: 'line', closable: false, addable: false } }, { label: '药丸', props: { ...base, variant: 'pill', closable: false, addable: false } },
      { label: '可编辑', props: { ...base, variant: 'card', closable: true, addable: true } }
    ] },
    Anchor: { basic: { props: { items: [{ title: '概览', href: '#anchor-overview' }, { title: 'API', href: '#anchor-api' }, { title: '常见问题', href: '#anchor-faq' }] }, demo: 'anchor-scroll' } },
    Sheet: { basic: { props: { ...base, placement: 'right' } }, variants: ['top', 'right', 'bottom', 'left'].map(placement => ({ label: `${placement === 'top' ? '上方' : placement === 'right' ? '右侧' : placement === 'bottom' ? '下方' : '左侧'}抽屉`, props: { ...base, placement } })) },
    BackTop: { basic: { props: { ...base, visibilityHeight: 80 }, demo: 'backtop-scroll' }, variants: [{ label: '方角', props: { ...base, visibilityHeight: 0, radius: 8, size: 40 } }, { label: '圆形', props: { ...base, visibilityHeight: 0, radius: '50%', size: 44 } }] },
    Steps: { variants: [{ label: '水平', props: base }, { label: '垂直', props: { ...base, direction: 'vertical' } }, { label: '错误状态', props: { ...base, status: 'error' } }] },
    Progress: { basic: { props: { ...base, value: 72 } }, variants: [{ label: '线性', props: base }, { label: '条纹', props: { ...base, striped: true, animated: true } }, { label: '环形', props: { ...base, type: 'circle', size: 120 } }] },
    Alert: { basic: { props: base, demo: 'feedback-trigger' } }, Toast: { basic: { props: { ...base, modelValue: false }, demo: 'feedback-trigger' } }, Notification: { basic: { props: { ...base, modelValue: false }, demo: 'feedback-trigger' } },
    Card: { basic: { props: { title: '基础卡片', description: '用于承载一组相关内容。' }, slot: '这里是卡片内容。', demo: 'card-basic' } },
    Separator: { basic: { props: base, demo: 'separator-content' } }, Affix: { basic: { props: base, demo: 'affix-scroll' } },
    Grid: { basic: { props: base, demo: 'grid-cards' } }, Space: { basic: { props: base, demo: 'space-actions' } },
    OverflowList: { basic: { props: { ...base, max: 3 } }, variants: [{ label: '从末尾折叠', props: { ...base, max: 3, collapseFrom: 'end' } }, { label: '从开头折叠', props: { ...base, max: 2, collapseFrom: 'start' } }] }
  }
  return { basic: map[name]?.basic ?? basic, variants: map[name]?.variants }
}

export function getComponentExamples(manifest: BaseComponentManifest): ComponentDocExample[] {
  const base = basePreviewProps[manifest.name] ?? {}
  const slot = slotText[manifest.name]
  const curated = curatedCases(manifest.name, base, slot)
  const basicCase = curated.basic
  const variants = curated.variants ?? variationCases(manifest, base, slot)
  const states = stateCases(manifest, base, slot)
  const [sceneTitle, sceneDescription, sceneSlot] = sceneCopy[manifest.name] ?? [`${manifest.title}场景`, `在业务上下文中组合使用${manifest.title}。`, slot]
  const sceneCase = { props: { ...base, ...(sceneOverrides[manifest.name] ?? {}) }, slot: sceneSlot ?? slot }
  const scene: SceneMeta = { eyebrow: `${manifest.title} · 业务场景`, title: sceneTitle, description: sceneDescription }
  const basicDescriptions: Record<string, string> = {
    ButtonGroup: '把语义相关的操作组合起来；分隔线和文字附件不会破坏统一边界与焦点顺序。',
    RangeCalendar: '默认同时显示两个月，点击开始与结束日期即可形成连续范围，并支持完整键盘导航。',
    ScrollArea: '固定可视区域，内容仍使用原生滚动行为，滚动条按需显示。',
    Sidebar: '由 Provider 管理桌面折叠、移动端抽屉与快捷键，内部使用可组合部件组织导航。',
    Shimmer: '继承 currentColor 的纯 CSS 文字微光；系统要求减弱动画时会自动停止。',
    Input: '最简输入框只负责录入单行文本；可见标签应由 FormItem 提供，placeholder 仅用于输入提示。',
    Anchor: '点击目录项会滚动右侧示例容器，不会带动整篇文档跳动。',
    Calendar: '通栏月视图使用可读的日期间距，并随预览区域完整展开。',
    Tabs: '基础标签页只展示不可关闭的页签和对应内容，不混入额外状态。',
    Steps: '步骤标题与序号同行，连接线只占用步骤之间的剩余空间。',
    Sheet: '抽屉从屏幕边缘进入，基础用法默认从右侧打开。'
  }
  const variantDescriptions: Record<string, string> = {
    ButtonGroup: '覆盖横向、纵向、输入附件与整组禁用。', RangeCalendar: '覆盖单/双月、最大范围与分页翻月。',
    ScrollArea: '对比滚动条显示策略、横向和双向滚动。', Sidebar: '对比图标折叠、浮动、内嵌与右侧布局。',
    Shimmer: '控制播放次数、方向、颜色与速度。',
    Input: '分别对比尺寸、外观、圆角、计数清空和前后缀；每个案例只强调一组相关能力。',
    Sheet: '分别从上、右、下、左四个方向打开，尺寸与运动方向保持一致。',
    Calendar: '卡片模式保持足够的日期触控面积；通栏模式占满可用宽度。'
  }
  const examples: ComponentDocExample[] = [
    { key: 'basic', title: '基础用法', description: basicDescriptions[manifest.name] ?? `${manifest.title}最常用、最容易理解的配置。`, code: codeForCases(manifest.name, [basicCase]), kind: 'basic', cases: [basicCase] },
    { key: 'variants', title: '功能与变体', description: variantDescriptions[manifest.name] ?? `对比${manifest.title}公开 API 中真正可用的视觉或布局变化。`, code: codeForCases(manifest.name, variants), kind: 'gallery', cases: variants }
  ]
  if (states.length > 1) examples.push({ key: 'states', title: '交互状态', description: '集中检查正常、加载、禁用、只读或校验状态，具体条目随组件能力变化。', code: codeForCases(manifest.name, states), kind: 'gallery', cases: states })
  examples.push({
    key: 'scenario', title: '真实场景', description: sceneDescription,
    code: `<section class="demo-business-card">\n  <header><small>${scene.eyebrow}</small><h3>${scene.title}</h3><p>${scene.description}</p></header>\n  ${componentMarkup(manifest.name, sceneCase).replace(/\n/g, '\n  ')}\n</section>`,
    kind: 'scenario', cases: [sceneCase], scene
  })
  return examples
}
