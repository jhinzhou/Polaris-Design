import { supplementalComponentManifests } from './extended/manifests.ts'

/**
 * 基础组件的单一事实来源：文档目录、Props 表、AI 检索与代码生成共享此清单。
 * 这里刻意只保存 JSON 可序列化数据，任何 Agent 都能直接消费。
 */
export type BaseComponentCategory = 'action' | 'form' | 'data-display' | 'navigation' | 'feedback' | 'overlay' | 'disclosure' | 'layout'

export interface BasePropSpec {
  type: string
  default?: string
  required?: boolean
  description: string
}

export interface BaseComponentManifest {
  name: string
  slug: string
  title: string
  description: string
  category: BaseComponentCategory
  status: 'stable' | 'beta'
  since: string
  props: Record<string, BasePropSpec>
  events?: Record<string, string>
  slots?: Record<string, string>
  usage: { recommended: string[]; avoid: string[] }
  accessibility: string[]
  example: string
  tags: string[]
}

const modelValue: BasePropSpec = { type: 'unknown', description: '受控值，支持 v-model。具体类型见组件条目。' }
const disabled: BasePropSpec = { type: 'boolean', default: 'false', description: '禁用交互并降低视觉强调。' }
const formEvents = { 'update:modelValue': '值更新时触发，用于 v-model。', change: '值发生明确变更时触发。', focus: '获得焦点时触发。', blur: '失去焦点时触发。' }
const formAppearance: Record<string, BasePropSpec> = {
  size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '控件高度。' },
  variant: { type: "'outline' | 'filled' | 'underlined' | 'borderless'", default: "'outline'", description: '边框与背景风格。' },
  radius: { type: "'none' | 'small' | 'medium' | 'large' | 'full' | number", default: "'medium'", description: '圆角。' },
  width: { type: 'string | number', default: '320px', description: '默认宽度；在 FormItem 内自动占满容器。' }
}

const coreBaseComponentManifests: BaseComponentManifest[] = [
  {
    name: 'Button', slug: 'button', title: '按钮', category: 'action', status: 'stable', since: '0.1.0',
    description: '触发即时操作，覆盖主按钮、次按钮、描边、幽灵和危险操作。',
    props: { variant: { type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'", default: "'primary'", description: '视觉层级。' }, size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '按钮尺寸。' }, loading: { type: 'boolean', default: 'false', description: '展示加载态并阻止重复点击。' }, disabled, block: { type: 'boolean', default: 'false', description: '占满容器宽度。' }, nativeType: { type: "'button' | 'submit' | 'reset'", default: "'button'", description: '原生 button 类型。' } },
    events: { click: '可用状态下点击时触发，载荷为 MouseEvent。' }, slots: { default: '按钮内容，可放文字和图标。' },
    usage: { recommended: ['表单提交', '确认操作', '工具栏动作'], avoid: ['用多个 primary 按钮竞争同一视觉层级', '用按钮代替页面导航链接'] }, accessibility: ['默认 nativeType 为 button，避免表单误提交。', '纯图标按钮必须提供可访问名称。'],
    example: '<Button variant="primary" :loading="saving" @click="save">保存更改</Button>', tags: ['action', 'cta', 'submit']
  },
  {
    name: 'Toggle', slug: 'toggle', title: '切换按钮', category: 'action', status: 'stable', since: '0.2.0', description: '在按下与未按下状态间切换的轻量按钮。',
    props: { modelValue: { ...modelValue, type: 'boolean' }, variant: { type: "'default' | 'outline'", default: "'default'", description: '视觉样式。' }, size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '控件尺寸。' }, disabled, ariaLabel: { type: 'string', description: '纯图标场景的可访问名称。' } }, events: { 'update:modelValue': '按下状态变化。', change: '用户触发变化。' }, slots: { default: '图标或短文本。' },
    usage: { recommended: ['文本格式工具', '视图开关'], avoid: ['代替需要明确标签的 Switch'] }, accessibility: ['使用 aria-pressed 暴露状态。'], example: '<Toggle v-model="bold" aria-label="加粗"><Bold :size="16" /></Toggle>', tags: ['pressed', 'toolbar']
  },
  {
    name: 'ToggleGroup', slug: 'toggle-group', title: '切换按钮组', category: 'action', status: 'stable', since: '0.2.0', description: '在一组紧凑选项中单选或多选。',
    props: { modelValue: { ...modelValue, type: 'string | string[]' }, items: { type: 'ToggleGroupItem[]', required: true, description: '选项数据。' }, multiple: { type: 'boolean', default: 'false', description: '是否允许多选。' } }, events: { 'update:modelValue': '选择变化。', change: '用户触发选择变化。' }, usage: { recommended: ['对齐方式', '视图模式', '格式组合'], avoid: ['超过 7 个选项', '替代长文本 RadioGroup'] }, accessibility: ['容器使用 group 语义。'], example: '<ToggleGroup v-model="view" :items="viewOptions" />', tags: ['segmented', 'toolbar']
  },
  {
    name: 'Input', slug: 'input', title: '输入框', category: 'form', status: 'stable', since: '0.1.0', description: '单行文本、密码、数字和邮箱输入。',
    props: { modelValue: { ...modelValue, type: 'string' }, type: { type: "'text' | 'password' | 'number' | 'email' | 'search' | 'tel' | 'url'", default: "'text'", description: '原生输入类型。' }, placeholder: { type: 'string', description: '空值提示。' }, clearable: { type: 'boolean', default: 'false', description: '显示清空按钮。' }, maxlength: { type: 'number', description: '最大长度。' }, showCount: { type: 'boolean', default: 'false', description: '显示字符计数。' }, showPassword: { type: 'boolean', default: 'false', description: '密码可见性切换。' }, ...formAppearance, disabled, readonly: { type: 'boolean', default: 'false', description: '只读状态。' }, error: { type: 'string', description: '非空时进入错误视觉态。' } }, events: { ...formEvents, input: '每次输入时触发。', clear: '清空时触发。', pressEnter: '按下回车时触发。' }, slots: { prepend: '前置附加区。', prefix: '输入前缀。', suffix: '输入后缀。', append: '后置附加区。' },
    usage: { recommended: ['短文本', '搜索关键词', '账号信息'], avoid: ['多行内容', '把 placeholder 当成唯一标签'] }, accessibility: ['配合 FormItem 提供可见标签。'], example: '<Input v-model="email" type="email" placeholder="name@company.com" />', tags: ['text-field', 'form']
  },
  {
    name: 'Textarea', slug: 'textarea', title: '多行输入', category: 'form', status: 'stable', since: '0.2.0', description: '用于备注、描述等多行文本输入。',
    props: { modelValue: { ...modelValue, type: 'string' }, rows: { type: 'number', default: '4', description: '默认行数。' }, maxlength: { type: 'number', description: '最大字符数。' }, showCount: { type: 'boolean', default: 'false', description: '展示字符计数。' }, resize: { type: "'none' | 'vertical' | 'both'", default: "'vertical'", description: '调整尺寸方式。' }, placeholder: { type: 'string', description: '空值提示。' }, ...formAppearance, disabled, readonly: { type: 'boolean', default: 'false', description: '只读状态。' }, error: { type: 'string', description: '非空时进入错误视觉态。' } }, events: { ...formEvents, input: '每次输入时触发。', clear: '清空时触发。' },
    usage: { recommended: ['备注', '描述', '反馈'], avoid: ['富文本内容', '单行短值'] }, accessibility: ['字符计数不替代显式长度说明。'], example: '<Textarea v-model="note" :maxlength="200" show-count placeholder="补充说明" />', tags: ['multiline', 'form']
  },
  {
    name: 'Select', slug: 'select', title: '选择器', category: 'form', status: 'stable', since: '0.1.0', description: '支持键盘导航与 typeahead 的单选下拉框。',
    props: { modelValue: { ...modelValue, type: 'string | number | null' }, options: { type: 'SelectOption[]', required: true, description: '选项数组。' }, placeholder: { type: 'string', description: '未选择提示，由业务或国际化层提供。' }, searchable: { type: 'boolean', default: 'false', description: '可搜索。' }, searchPlaceholder: { type: 'string', description: '搜索提示。' }, emptyText: { type: 'string', description: '空状态文案。' }, loadingText: { type: 'string', description: '加载文案。' }, clearable: { type: 'boolean', default: 'false', description: '可清空。' }, ...formAppearance, disabled, readonly: { type: 'boolean', default: 'false', description: '只读状态。' }, error: { type: 'string', description: '错误信息。' } }, events: { ...formEvents, clear: '清空。', search: '搜索值变化。', openChange: '下拉面板开合。' }, slots: { prefix: '前缀。', suffix: '后缀。', option: '自定义选项。', empty: '空状态。', loading: '加载状态。' },
    usage: { recommended: ['2–12 个固定选项', '状态筛选'], avoid: ['大量可搜索数据，应使用 Command/业务选择器', '多选场景'] }, accessibility: ['基于 Reka UI，内置焦点管理和键盘导航。'], example: '<Select v-model="status" :options="statusOptions" placeholder="选择状态" />', tags: ['dropdown', 'combobox', 'form']
  },
  {
    name: 'Checkbox', slug: 'checkbox', title: '复选框', category: 'form', status: 'stable', since: '0.2.0', description: '独立布尔选项或多选列表项。',
    props: { modelValue: { ...modelValue, type: 'boolean' }, indeterminate: { type: 'boolean', default: 'false', description: '部分选中状态。' }, label: { type: 'string', description: '可见标签。' }, disabled }, events: { 'update:modelValue': '选中状态变化。', change: '用户触发变化。' }, slots: { default: '自定义标签。' }, usage: { recommended: ['条款确认', '多项选择', '表格全选'], avoid: ['互斥选项，应使用 RadioGroup'] }, accessibility: ['标签与控件自动关联。', '支持 indeterminate 状态。'], example: '<Checkbox v-model="accepted" label="我已阅读并同意" />', tags: ['check', 'form']
  },
  {
    name: 'RadioGroup', slug: 'radio-group', title: '单选组', category: 'form', status: 'stable', since: '0.2.0', description: '展示所有互斥选项，适合数量较少且需要对比的选择。',
    props: { modelValue: { ...modelValue, type: 'string | number' }, options: { type: 'SelectOption[]', required: true, description: '选项数组。' }, orientation: { type: "'horizontal' | 'vertical'", default: "'vertical'", description: '排列方向。' }, disabled }, events: { 'update:modelValue': '选择变化。', change: '用户触发选择变化。' }, usage: { recommended: ['2–5 个互斥选项', '套餐或策略对比'], avoid: ['选项非常多', '允许多选'] }, accessibility: ['基于 Reka UI RadioGroup。'], example: '<RadioGroup v-model="plan" :options="plans" orientation="horizontal" />', tags: ['choice', 'form']
  },
  {
    name: 'Switch', slug: 'switch', title: '开关', category: 'form', status: 'stable', since: '0.2.0', description: '立即生效的开/关设置。', props: { modelValue: { ...modelValue, type: 'boolean | string | number' }, activeValue: { type: 'boolean | string | number', default: 'true', description: '开启时的绑定值。' }, inactiveValue: { type: 'boolean | string | number', default: 'false', description: '关闭时的绑定值。' }, label: { type: 'string', description: '设置名称。' }, loading: { type: 'boolean', default: 'false', description: '加载状态。' }, checkedColor: { type: 'string', description: '开启颜色。' }, uncheckedColor: { type: 'string', description: '关闭颜色。' }, disabled }, events: { 'update:modelValue': '开关状态变化。', change: '用户触发变化。' }, usage: { recommended: ['功能启停', '即时偏好设置'], avoid: ['需要提交后才生效的确认项'] }, accessibility: ['标签与 switch 语义自动关联。'], example: '<Switch v-model="notifications" label="接收通知" />', tags: ['boolean', 'setting']
  },
  {
    name: 'Slider', slug: 'slider', title: '滑块', category: 'form', status: 'stable', since: '0.2.0', description: '在连续或分级范围内选择数值。', props: { modelValue: { ...modelValue, type: 'number | [number, number]' }, min: { type: 'number', default: '0', description: '最小值。' }, max: { type: 'number', default: '100', description: '最大值。' }, step: { type: 'number', default: '1', description: '步进。' }, range: { type: 'boolean', default: 'false', description: '范围双滑块。' }, showValue: { type: 'boolean', default: 'false', description: '显示常驻值。' }, showTooltip: { type: 'boolean', default: 'true', description: '悬浮时显示数值提示。' }, showMarks: { type: 'boolean', default: 'true', description: '显示标记文字。' }, disabled }, events: { 'update:modelValue': '拖动时持续更新。', change: '拖动提交时触发。' }, usage: { recommended: ['音量', '透明度', '阈值'], avoid: ['要求精确录入的数值'] }, accessibility: ['暴露当前值和范围。'], example: '<Slider v-model="volume" :max="100" :show-tooltip="false" />', tags: ['range', 'number']
  },
  {
    name: 'InputOtp', slug: 'input-otp', title: '验证码输入', category: 'form', status: 'stable', since: '0.2.0', description: '分格输入一次性验证码，支持整段粘贴。', props: { modelValue: { ...modelValue, type: 'string' }, length: { type: 'number', default: '6', description: '验证码位数。' }, masked: { type: 'boolean', default: 'false', description: '隐藏输入字符。' }, disabled }, events: { 'update:modelValue': '值更新。', complete: '填满所有位时触发。' }, usage: { recommended: ['短信验证码', '动态口令'], avoid: ['普通密码', '非数字验证码'] }, accessibility: ['每一格提供序号标签。', '支持一次性验证码自动填充。'], example: '<InputOtp v-model="code" :length="6" @complete="verify" />', tags: ['otp', 'verification']
  },
  {
    name: 'FormItem', slug: 'form-item', title: '表单项', category: 'form', status: 'stable', since: '0.1.0', description: '统一组织标签、必填标记、控件与错误信息。', props: { label: { type: 'string', description: '字段标签。' }, required: { type: 'boolean', default: 'false', description: '显示必填标记。' }, error: { type: 'string', description: '校验错误。' } }, slots: { default: '表单控件。' }, usage: { recommended: ['所有有标签的表单字段'], avoid: ['纯展示内容'] }, accessibility: ['错误信息紧邻字段展示。'], example: '<FormItem label="邮箱" required :error="errors.email"><Input v-model="email" /></FormItem>', tags: ['label', 'validation']
  },
  {
    name: 'Badge', slug: 'badge', title: '徽标', category: 'data-display', status: 'stable', since: '0.2.0', description: '展示状态、分类或短标签。', props: { variant: { type: "'solid' | 'soft' | 'outline'", default: "'soft'", description: '视觉强度。' }, color: { type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'default'", description: '语义颜色，与 variant 独立组合。' }, closable: { type: 'boolean', default: 'false', description: '显示关闭按钮。' } }, events: { close: '点击关闭按钮。' }, slots: { default: '短文本。' }, usage: { recommended: ['状态', '分类', '计数'], avoid: ['长句', '代替 Button'] }, accessibility: ['不要只依赖颜色表达状态。'], example: '<Badge variant="outline" color="success">运行中</Badge>', tags: ['tag', 'status']
  },
  {
    name: 'Avatar', slug: 'avatar', title: '头像', category: 'data-display', status: 'stable', since: '0.2.0', description: '显示人物或实体图像，并提供可靠的文字回退。', props: { src: { type: 'string', description: '图片地址。' }, alt: { type: 'string', description: '图片替代文本。' }, fallback: { type: 'string', default: "'?'", description: '加载失败时显示。' }, size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '头像尺寸。' }, shape: { type: "'circle' | 'square'", default: "'circle'", description: '形状。' } }, usage: { recommended: ['用户', '团队', '产品图标'], avoid: ['无含义的装饰图'] }, accessibility: ['有意义的图像提供 alt。'], example: '<Avatar :src="user.avatar" :fallback="user.name.slice(0, 1)" />', tags: ['user', 'image']
  },
  {
    name: 'Card', slug: 'card', title: '卡片', category: 'layout', status: 'stable', since: '0.2.0', description: '承载相关信息和操作的基础表面。', props: { title: { type: 'string', description: '卡片标题。' }, description: { type: 'string', description: '辅助说明。' }, interactive: { type: 'boolean', default: 'false', description: '启用悬浮反馈。' }, padding: { type: "'none' | 'small' | 'medium' | 'large'", default: "'medium'", description: '内边距。' } }, slots: { header: '自定义头部。', default: '主要内容。', footer: '底部操作。' }, usage: { recommended: ['内容分组', '摘要', '设置项'], avoid: ['无限嵌套卡片'] }, accessibility: ['默认使用 section 语义。'], example: '<Card title="账户安全" description="最近 30 天没有异常登录">…</Card>', tags: ['surface', 'container']
  },
  {
    name: 'Table', slug: 'table', title: '表格', category: 'data-display', status: 'stable', since: '0.1.0', description: '配置驱动的数据表格，支持排序、选择、固定列、粘性表头和展开行。', props: { columns: { type: 'TableColumn[]', required: true, description: '列定义，支持宽度、对齐、排序、固定、省略与格式化。' }, data: { type: 'Row[]', required: true, description: '行数据。' }, loading: { type: 'boolean', default: 'false', description: '加载态。' }, rowKey: { type: 'keyof Row | (row) => string | number', description: '稳定行键。' }, emptyText: { type: 'string', description: '空状态文案，由业务或国际化层提供。' }, size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '密度。' }, bordered: { type: 'boolean', default: 'false', description: '显示单元格边框。' }, stripe: { type: 'boolean', default: 'false', description: '斑马纹。' }, hoverable: { type: 'boolean', default: 'true', description: '行悬浮反馈。' }, stickyHeader: { type: 'boolean | number', default: 'false', description: '粘性表头与顶部偏移。' }, maxHeight: { type: 'string | number', description: '表体最大高度。' }, selectable: { type: 'boolean', default: 'false', description: '可选择行。' }, selectedKeys: { type: '(string | number)[]', default: '[]', description: '受控选中行。' }, expandable: { type: 'boolean', default: 'false', description: '可展开行。' }, expandedKeys: { type: '(string | number)[]', default: '[]', description: '受控展开行。' } }, events: { 'update:selectedKeys': '选中行变化。', selectionChange: '选择变化，返回键与行数据。', sortChange: '排序变化。', 'update:expandedKeys': '展开行变化。', expandChange: '单行展开状态变化。', rowClick: '单击行。', rowDblclick: '双击行。', cellClick: '单击单元格。' }, slots: { 'header-{key}': '按列键自定义表头。', 'cell-{key}': '按列键自定义单元格。', expand: '展开行内容。', empty: '空状态。', loading: '加载状态。', footer: '表格底部。' }, usage: { recommended: ['结构化数据比较', '管理列表'], avoid: ['移动端展示极多列', '非结构化内容'] }, accessibility: ['使用原生 table 语义。'], example: '<Table :columns="columns" :data="rows" row-key="id" selectable stripe />', tags: ['data-grid', 'list']
  },
  {
    name: 'Skeleton', slug: 'skeleton', title: '骨架屏', category: 'feedback', status: 'stable', since: '0.2.0', description: '在内容结构可预测时提供加载占位。', props: { width: { type: 'string', default: "'100%'", description: '宽度。' }, height: { type: 'string', default: "'1rem'", description: '高度。' }, circle: { type: 'boolean', default: 'false', description: '圆形占位。' } }, usage: { recommended: ['首屏卡片', '列表行加载'], avoid: ['无法预测布局的长任务'] }, accessibility: ['装饰性占位对读屏隐藏。'], example: '<Skeleton width="60%" height="20px" />', tags: ['loading', 'placeholder']
  },
  {
    name: 'Progress', slug: 'progress', title: '进度条', category: 'feedback', status: 'stable', since: '0.2.0', description: '展示可量化任务的完成进度。', props: { value: { type: 'number', default: '0', description: '当前值。' }, max: { type: 'number', default: '100', description: '最大值。' }, label: { type: 'string', description: '任务标签。' }, showValue: { type: 'boolean', default: 'false', description: '显示百分比。' } }, usage: { recommended: ['上传', '导入', '步骤完成度'], avoid: ['无法估算的等待，应使用 Loading'] }, accessibility: ['基于进度条原语暴露 value/max。'], example: '<Progress :value="uploadProgress" label="上传中" show-value />', tags: ['loading', 'percent']
  },
  {
    name: 'Separator', slug: 'separator', title: '分隔线', category: 'layout', status: 'stable', since: '0.2.0', description: '分隔相邻内容区域。', props: { orientation: { type: "'horizontal' | 'vertical'", default: "'horizontal'", description: '方向。' }, decorative: { type: 'boolean', default: 'true', description: '是否仅为装饰。' } }, usage: { recommended: ['菜单分组', '工具栏分区'], avoid: ['用大量分隔线修复层级混乱'] }, accessibility: ['非装饰场景提供 separator 语义。'], example: '<Separator />', tags: ['divider', 'layout']
  },
  {
    name: 'Breadcrumb', slug: 'breadcrumb', title: '面包屑', category: 'navigation', status: 'stable', since: '0.2.0', description: '展示当前页面在信息层级中的位置。', props: { items: { type: 'BreadcrumbItem[]', required: true, description: '路径节点。' } }, usage: { recommended: ['三层以上信息架构', '详情页'], avoid: ['扁平应用', '替代历史后退'] }, accessibility: ['使用 breadcrumb 导航语义。', '当前项带 aria-current。'], example: '<Breadcrumb :items="[{ label: \'组件\', href: \'/components/\' }, { label: \'Button\' }]" />', tags: ['path', 'navigation']
  },
  {
    name: 'Pagination', slug: 'pagination', title: '分页', category: 'navigation', status: 'stable', since: '0.1.0', description: '在大数据集合中按页导航。', props: { modelValue: { ...modelValue, type: 'number' }, total: { type: 'number', required: true, description: '数据总数。' }, pageSize: { type: 'number', default: '10', description: '每页数量。' }, pageSizeOptions: { type: 'number[]', default: '[10, 20, 50, 100]', description: '每页数量候选项。' }, size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '尺寸。' }, simple: { type: 'boolean', default: 'false', description: '简洁模式。' }, showTotal: { type: 'boolean', default: 'false', description: '显示总数。' }, showJumper: { type: 'boolean', default: 'false', description: '显示跳转输入。' }, showPageSize: { type: 'boolean', default: 'false', description: '显示每页数量选择。' }, totalText: { type: 'string', description: '总数模板，例如“共 {total} 条”。' }, pageSizeText: { type: 'string', description: '每页模板，例如“{size} 条/页”。' }, jumperText: { type: 'string', description: '跳转提示。' }, pageUnit: { type: 'string', description: '页码单位。' } }, events: { 'update:modelValue': '当前页变化。', 'update:pageSize': '每页数量变化。', change: '用户切页。', pageSizeChange: '每页数量提交。' }, slots: { total: '总数。', prev: '上一页。', next: '下一页。' }, usage: { recommended: ['后台列表', '搜索结果'], avoid: ['少量数据', '连续信息流'] }, accessibility: ['容器提供分页导航标签。'], example: '<Pagination v-model="page" :total="128" total-text="共 {total} 条" page-size-text="{size} 条/页" />', tags: ['pages', 'navigation']
  },
  {
    name: 'Tabs', slug: 'tabs', title: '标签页', category: 'navigation', status: 'stable', since: '0.2.0', description: '在同一上下文中切换并列内容。', props: { modelValue: { ...modelValue, type: 'string' }, items: { type: 'TabItem[]', required: true, description: '标签定义。' }, variant: { type: "'line' | 'pill'", default: "'line'", description: '视觉风格。' } }, events: { 'update:modelValue': '当前标签变化。', change: '用户切换标签。' }, slots: { '{value}': '对应标签内容。' }, usage: { recommended: ['并列视图', '设置分组'], avoid: ['顺序步骤', '超过 7 个标签'] }, accessibility: ['基于 Reka UI，支持方向键与 roving focus。'], example: '<Tabs v-model="tab" :items="tabs"><template #overview>概览内容</template></Tabs>', tags: ['navigation', 'panels']
  },
  {
    name: 'Alert', slug: 'alert', title: '提示', category: 'feedback', status: 'stable', since: '0.2.0', description: '在页面流中展示重要信息、警告或结果。', props: { title: { type: 'string', description: '标题。' }, status: { type: "'default' | 'success' | 'warning' | 'danger' | 'info'", default: "'info'", description: '语义状态。' } }, slots: { default: '说明内容。' }, usage: { recommended: ['表单级错误', '风险提示', '操作结果'], avoid: ['短暂反馈，应使用 Toast'] }, accessibility: ['使用 alert 语义。', '同时使用图标和文字表达状态。'], example: '<Alert status="warning" title="需要注意">此操作将在 24 小时后生效。</Alert>', tags: ['notice', 'message']
  },
  {
    name: 'Empty', slug: 'empty', title: '空状态', category: 'feedback', status: 'stable', since: '0.1.0', description: '数据为空时解释原因并引导下一步。', props: { description: { type: 'string', description: '空状态说明，由业务或国际化层提供。' }, image: { type: 'string', description: '自定义图片。' }, imageSize: { type: 'number | string', default: '72', description: '图片尺寸。' } }, slots: { description: '自定义说明。', image: '自定义图形。', action: '建议操作。' }, usage: { recommended: ['初次使用', '筛选无结果'], avoid: ['加载过程'] }, accessibility: ['说明应具体而可行动。'], example: '<Empty description="还没有项目"><template #action><Button>创建项目</Button></template></Empty>', tags: ['zero-state', 'feedback']
  },
  {
    name: 'Loading', slug: 'loading', title: '加载指示', category: 'feedback', status: 'stable', since: '0.1.0', description: '不可量化等待的紧凑加载反馈。', props: { text: { type: 'string', description: '状态文字，由业务或国际化层提供。' }, size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '尺寸。' }, fullscreen: { type: 'boolean', default: 'false', description: '全屏展示。' }, overlay: { type: 'boolean', default: 'false', description: '覆盖容器。' } }, slots: { default: '状态文字。', icon: '加载图形。' }, usage: { recommended: ['按钮外的短时等待', '局部异步区域'], avoid: ['可量化进度', '内容结构可预测的首屏'] }, accessibility: ['业务应传入可理解的状态文字。'], example: '<Loading text="正在同步" />', tags: ['spinner', 'feedback']
  },
  {
    name: 'Toast', slug: 'toast', title: '轻提示', category: 'feedback', status: 'stable', since: '0.2.0', description: '短暂展示操作结果，不阻塞当前任务。', props: { modelValue: { ...modelValue, type: 'boolean' }, title: { type: 'string', required: true, description: '提示标题。' }, description: { type: 'string', description: '补充信息。' }, status: { type: "'default' | 'success' | 'warning' | 'danger' | 'info'", default: "'default'", description: '状态。' }, duration: { type: 'number', default: '4000', description: '自动关闭毫秒数，0 表示不自动关闭。' }, actionText: { type: 'string', description: '可选操作文字。' } }, events: { 'update:modelValue': '显示状态变化。', action: '点击操作。', close: '关闭时触发。' }, usage: { recommended: ['保存成功', '复制完成', '可恢复错误'], avoid: ['需要用户立即决策的阻塞信息'] }, accessibility: ['使用礼貌 live region。'], example: '<Toast v-model="showSaved" title="已保存" status="success" />', tags: ['notification', 'feedback']
  },
  {
    name: 'Dialog', slug: 'dialog', title: '对话框', category: 'overlay', status: 'stable', since: '0.1.0', description: '需要用户集中注意并完成确认或短任务的模态窗口。', props: { modelValue: { ...modelValue, type: 'boolean' }, title: { type: 'string', description: '标题。' }, closeOnOverlay: { type: 'boolean', default: 'true', description: '点击遮罩是否关闭。' } }, events: { 'update:modelValue': '打开状态变化。', close: '关闭后触发。' }, slots: { title: '自定义标题。', default: '主体。', footer: '操作区。' }, usage: { recommended: ['危险确认', '短表单'], avoid: ['复杂多步骤任务', '仅展示无关信息'] }, accessibility: ['基于 Reka UI，内置焦点陷阱、Esc 关闭和焦点返回。'], example: '<Dialog v-model="open" title="删除项目？"><template #footer><Button variant="danger">确认删除</Button></template></Dialog>', tags: ['modal', 'overlay']
  },
  {
    name: 'Sheet', slug: 'sheet', title: '抽屉', category: 'overlay', status: 'stable', since: '0.2.0', description: '从屏幕边缘进入的辅助任务面板。', props: { modelValue: { ...modelValue, type: 'boolean' }, title: { type: 'string', description: '标题。' }, description: { type: 'string', description: '说明。' }, side: { type: "'top' | 'right' | 'bottom' | 'left'", default: "'right'", description: '进入方向。' }, size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '尺寸。' } }, events: { 'update:modelValue': '打开状态变化。', close: '关闭后触发。' }, slots: { default: '主体。', footer: '操作区。' }, usage: { recommended: ['详情预览', '筛选面板', '辅助编辑'], avoid: ['必须立即确认的高风险操作'] }, accessibility: ['复用 Dialog 原语的焦点管理。'], example: '<Sheet v-model="open" title="项目详情" placement="right">…</Sheet>', tags: ['drawer', 'overlay']
  },
  {
    name: 'Popover', slug: 'popover', title: '弹出层', category: 'overlay', status: 'stable', since: '0.2.0', description: '围绕触发器展示轻量交互内容。', props: { modelValue: { ...modelValue, type: 'boolean' }, side: { type: "'top' | 'right' | 'bottom' | 'left'", default: "'bottom'", description: '首选方向。' }, align: { type: "'start' | 'center' | 'end'", default: "'center'", description: '对齐。' }, width: { type: 'string', default: "'320px'", description: '内容宽度。' } }, events: { 'update:modelValue': '打开状态变化。' }, slots: { trigger: '触发元素。', default: '弹出内容。' }, usage: { recommended: ['日期选择', '小型设置', '信息预览'], avoid: ['长表单', '危险确认'] }, accessibility: ['基于 Reka UI 处理定位与外部点击。'], example: '<Popover v-model="open"><template #trigger><Button>打开</Button></template>内容</Popover>', tags: ['floating', 'overlay']
  },
  {
    name: 'Tooltip', slug: 'tooltip', title: '文字提示', category: 'overlay', status: 'stable', since: '0.2.0', description: '为图标或截断内容提供简短补充说明。', props: { content: { type: 'string', required: true, description: '提示文字。' }, side: { type: "'top' | 'right' | 'bottom' | 'left'", default: "'top'", description: '首选方向。' }, delay: { type: 'number', default: '300', description: '显示延迟。' } }, slots: { default: '触发元素。' }, usage: { recommended: ['纯图标按钮说明', '截断文本'], avoid: ['承载关键操作', '长段落'] }, accessibility: ['支持键盘聚焦触发。'], example: '<Tooltip content="复制链接"><Button variant="ghost">复制</Button></Tooltip>', tags: ['hint', 'overlay']
  },
  {
    name: 'DropdownMenu', slug: 'dropdown-menu', title: '下拉菜单', category: 'overlay', status: 'stable', since: '0.2.0', description: '由触发器打开的一组上下文操作。', props: { items: { type: 'DropdownMenuItemData[]', required: true, description: '菜单项。' }, label: { type: 'string', description: '分组标签。' }, align: { type: "'start' | 'center' | 'end'", default: "'end'", description: '对齐。' } }, events: { select: '选择菜单项，载荷为 key。' }, slots: { trigger: '触发元素。' }, usage: { recommended: ['次要操作集合', '更多菜单'], avoid: ['主要操作', '复杂表单'] }, accessibility: ['基于 Reka UI，支持完整菜单键盘模式。'], example: '<DropdownMenu :items="actions" @select="run"><template #trigger><Button variant="ghost">更多</Button></template></DropdownMenu>', tags: ['menu', 'actions']
  },
  {
    name: 'Command', slug: 'command', title: '命令面板', category: 'overlay', status: 'stable', since: '0.2.0', description: '可搜索的操作或跳转列表，是组合搜索体验的基础。', props: { items: { type: 'CommandItem[]', required: true, description: '命令数据。' }, placeholder: { type: 'string', description: '搜索提示，由业务或国际化层提供。' }, emptyText: { type: 'string', description: '无结果文案。' }, ariaLabel: { type: 'string', description: '搜索框可访问名称。' } }, events: { select: '选择命令，载荷为 value。' }, usage: { recommended: ['全局命令', '快速跳转', '可搜索选项'], avoid: ['固定少量选项'] }, accessibility: ['业务应提供明确的搜索标签。', '禁用项不可触发。'], example: '<Command :items="commands" placeholder="搜索页面或命令" empty-text="无匹配结果" @select="execute" />', tags: ['search', 'palette']
  },
  {
    name: 'Accordion', slug: 'accordion', title: '手风琴', category: 'disclosure', status: 'stable', since: '0.2.0', description: '在有限空间内按需展开一组内容。', props: { items: { type: 'AccordionItemData[]', required: true, description: '折叠项。' }, modelValue: { ...modelValue, type: 'string | string[]' }, multiple: { type: 'boolean', default: 'false', description: '允许同时展开多项。' }, collapsible: { type: 'boolean', default: 'true', description: '允许全部收起。' } }, slots: { '{value}': '按 value 自定义内容。' }, usage: { recommended: ['FAQ', '次要详情', '设置分组'], avoid: ['必须同时比较的内容'] }, accessibility: ['基于 Reka UI，支持键盘导航和 aria-expanded。'], example: '<Accordion :items="faqItems" />', tags: ['collapse', 'faq']
  },
  {
    name: 'Collapsible', slug: 'collapsible', title: '折叠面板', category: 'disclosure', status: 'stable', since: '0.2.0', description: '控制单一区域的显示与隐藏。', props: { modelValue: { ...modelValue, type: 'boolean' }, title: { type: 'string', description: '触发器标题。' }, disabled }, events: { 'update:modelValue': '展开状态变化。' }, slots: { trigger: '自定义触发器。', default: '折叠内容。' }, usage: { recommended: ['高级选项', '可选详情'], avoid: ['多项集合，应使用 Accordion'] }, accessibility: ['触发器自动暴露展开状态。'], example: '<Collapsible v-model="open" title="高级选项">…</Collapsible>', tags: ['collapse', 'details']
  }
]

const sizeProp: BasePropSpec = { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '统一尺寸。' }
const readonlyProp: BasePropSpec = { type: 'boolean', default: 'false', description: '只读状态，可聚焦但不可修改。' }
const clearableProp: BasePropSpec = { type: 'boolean', default: 'false', description: '有值时显示清空操作。' }
const closableProp: BasePropSpec = { type: 'boolean', default: 'false', description: '显示关闭操作。' }
const placementProp: BasePropSpec = { type: "'top' | 'right' | 'bottom' | 'left'", description: '浮层首选方位。' }
const openEvents = { 'update:modelValue': '打开状态变化，用于 v-model。', openChange: '每次打开或关闭时触发，载荷为 boolean。', open: '打开后触发。', close: '关闭后触发。' }

type ManifestEnhancement = Pick<Partial<BaseComponentManifest>, 'props' | 'events' | 'slots'>
const manifestEnhancements: Record<string, ManifestEnhancement> = {
  Button: { props: { loadingText: { type: 'string', description: '加载态文字。' }, shape: { type: "'default' | 'round' | 'circle'", default: "'default'", description: '按钮形状。' }, autofocus: { type: 'boolean', default: 'false', description: '挂载时自动聚焦。' }, ariaLabel: { type: 'string', description: '纯图标按钮的可访问名称。' } }, slots: { default: '按钮内容。', prefix: '前置图标。', suffix: '后置图标。' } },
  ToggleGroup: { props: { disabled, readonly: readonlyProp, size: sizeProp, orientation: { type: "'horizontal' | 'vertical'", default: "'horizontal'", description: '排列方向。' }, ariaLabel: { type: 'string', description: '分组可访问名称。' } }, slots: { item: '自定义选项，参数为 item、selected。' } },
  Input: { props: { size: sizeProp, clearable: clearableProp, minlength: { type: 'number', description: '最小字符数。' }, maxlength: { type: 'number', description: '最大字符数。' }, showCount: { type: 'boolean', default: 'false', description: '显示字符计数。' }, showPassword: { type: 'boolean', default: 'false', description: '密码输入显示可见性切换。' }, formatter: { type: '(value: string) => string', description: '非编辑态格式化显示值。' }, parser: { type: '(value: string) => string', description: '将输入文本解析为模型值。' }, name: { type: 'string', description: '原生表单字段名。' }, autocomplete: { type: 'string', default: "'off'", description: '原生自动填充策略。' } }, events: { ...formEvents, input: '每次输入时触发。', clear: '点击清空操作时触发。', pressEnter: '按下 Enter 时触发。', keydown: '按键按下时触发。' }, slots: { prepend: '输入框外前置内容。', prefix: '输入框内前缀。', suffix: '输入框内后缀。', append: '输入框外后置内容。' } },
  Textarea: { props: { size: sizeProp, clearable: clearableProp, minlength: { type: 'number', description: '最小字符数。' }, autosize: { type: 'boolean | { minRows?: number; maxRows?: number }', default: 'false', description: '按内容自动调整高度。' }, count: { type: '(value: string) => number', description: '自定义字符计数函数。' }, name: { type: 'string', description: '原生表单字段名。' } }, events: { ...formEvents, input: '每次输入时触发。', clear: '点击清空操作时触发。' } },
  Select: { props: { size: sizeProp, clearable: clearableProp, searchable: { type: 'boolean', default: 'false', description: '允许搜索选项。' }, loading: { type: 'boolean', default: 'false', description: '显示加载态。' }, emptyText: { type: 'string', default: "'暂无数据'", description: '无选项提示。' }, filterOption: { type: '(query, option) => boolean', description: '自定义过滤逻辑。' } }, events: { ...formEvents, clear: '清空时触发。', search: '搜索词变化时触发。', openChange: '下拉打开状态变化。' }, slots: { prefix: '触发器前缀。', suffix: '触发器后缀。', option: '自定义选项。', empty: '自定义空状态。', loading: '自定义加载态。' } },
  Checkbox: { props: { readonly: readonlyProp, size: sizeProp, name: { type: 'string', description: '原生表单字段名。' }, ariaLabel: { type: 'string', description: '可访问名称。' } } },
  RadioGroup: { props: { readonly: readonlyProp, size: sizeProp, name: { type: 'string', description: '原生表单字段名。' }, type: { type: "'radio' | 'button'", default: "'radio'", description: '单选框或分段按钮外观。' } }, slots: { option: '自定义选项，参数为 option、selected。' } },
  Switch: { props: { readonly: readonlyProp, loading: { type: 'boolean', default: 'false', description: '加载中并阻止切换。' }, size: sizeProp, checkedText: { type: 'string', description: '开启状态文字。' }, uncheckedText: { type: 'string', description: '关闭状态文字。' }, ariaLabel: { type: 'string', description: '可访问名称。' } } },
  Slider: { props: { modelValue: { ...modelValue, type: 'number | [number, number]' }, range: { type: 'boolean', default: 'false', description: '启用双滑块范围选择。' }, readonly: readonlyProp, vertical: { type: 'boolean', default: 'false', description: '垂直布局。' }, marks: { type: 'Record<number, string>', description: '刻度标记。' }, formatValue: { type: '(value: number) => string', description: '格式化显示值。' } }, events: { 'update:modelValue': '拖动时更新模型。', input: '拖动时持续触发。', change: '提交值时触发。' } },
  InputOtp: { props: { readonly: readonlyProp, size: sizeProp, pattern: { type: 'RegExp', default: '/\\d/', description: '允许输入的字符规则。' }, separator: { type: 'string', description: '分组分隔符。' }, separatorEvery: { type: 'number', description: '每多少位插入分隔符。' }, autofocus: { type: 'boolean', default: 'false', description: '自动聚焦首格。' } }, events: { 'update:modelValue': '值变化。', input: '每次输入时触发。', change: '完整值提交时触发。', complete: '填满所有位时触发。', focus: '输入格获得焦点。', blur: '输入格失去焦点。' } },
  FormItem: { props: { help: { type: 'string', description: '字段帮助信息。' }, extra: { type: 'string', description: '额外说明。' }, labelFor: { type: 'string', description: '关联控件 id。' }, labelWidth: { type: 'string | number', description: '标签宽度。' }, validateStatus: { type: "'default' | 'success' | 'warning' | 'error' | 'validating'", description: '校验状态。' } }, slots: { default: '表单控件。', label: '自定义标签。', help: '自定义帮助信息。', extra: '自定义额外信息。' } },
  Table: { props: { size: sizeProp, bordered: { type: 'boolean', default: 'false', description: '显示纵向边框。' }, stripe: { type: 'boolean', default: 'false', description: '显示斑马纹。' }, hoverable: { type: 'boolean', default: 'true', description: '启用行悬浮反馈。' }, showHeader: { type: 'boolean', default: 'true', description: '显示表头。' }, stickyHeader: { type: 'boolean | number', default: 'false', description: '吸顶表头，可传顶部偏移。' }, selectable: { type: 'boolean', default: 'false', description: '启用行选择。' }, selectedKeys: { type: 'Array<string | number>', default: '[]', description: '受控选中行键。' }, rowClass: { type: 'string | ((row, index) => string)', description: '行类名。' } }, events: { 'update:selectedKeys': '选中行键变化。', selectionChange: '行选择变化，载荷包含 keys 与 rows。', sortChange: '排序字段与方向变化。', rowClick: '点击行。', rowDblclick: '双击行。', cellClick: '点击单元格。' }, slots: { 'header-{key}': '自定义列表头。', 'cell-{key}': '自定义单元格。', loading: '自定义加载态。', empty: '自定义空状态。', footer: '表格底部。' } },
  Pagination: { props: { pageSizeOptions: { type: 'number[]', default: '[10, 20, 50, 100]', description: '每页数量选项。' }, disabled, size: sizeProp, simple: { type: 'boolean', default: 'false', description: '简洁分页。' }, showTotal: { type: 'boolean', default: 'false', description: '显示总数。' }, showJumper: { type: 'boolean', default: 'false', description: '显示页码跳转。' }, showPageSize: { type: 'boolean', default: 'false', description: '显示每页数量选择。' }, hideOnSinglePage: { type: 'boolean', default: 'false', description: '只有一页时隐藏。' } }, events: { 'update:modelValue': '当前页变化。', 'update:pageSize': '每页数量变化。', change: '页码或每页数量变化。', pageSizeChange: '每页数量变化。' }, slots: { total: '自定义总数。', prev: '自定义上一页。', next: '自定义下一页。' } },
  Badge: { props: { size: sizeProp, closable: closableProp }, events: { close: '点击关闭操作时触发。' } },
  Tag: { props: { size: sizeProp, closable: closableProp, bordered: { type: 'boolean', default: 'true', description: '显示边框。' } }, events: { close: '点击关闭操作时触发。' } },
  Avatar: { props: { size: { type: "'small' | 'medium' | 'large' | number", default: "'medium'", description: '预设或自定义像素尺寸。' }, fit: { type: "'cover' | 'contain' | 'fill' | 'scale-down'", default: "'cover'", description: '图片适配方式。' } }, events: { load: '图片加载成功。', error: '图片加载失败。' }, slots: { fallback: '图片不可用时的回退内容。' } },
  Card: { props: { hoverable: { type: 'boolean', default: 'false', description: '启用悬浮反馈。' }, bordered: { type: 'boolean', default: 'true', description: '显示边框。' }, loading: { type: 'boolean', default: 'false', description: '显示加载占位。' }, size: sizeProp }, slots: { cover: '封面媒体。', header: '自定义头部。', default: '主要内容。', loading: '自定义加载态。', footer: '底部内容。', actions: '卡片操作区。' } },
  Skeleton: { props: { loading: { type: 'boolean', default: 'true', description: '是否展示骨架；false 时渲染默认插槽。' }, rows: { type: 'number', default: '1', description: '骨架行数。' }, animated: { type: 'boolean', default: 'true', description: '启用闪动动画。' } }, slots: { template: '自定义骨架结构。', default: '加载完成后的真实内容。' } },
  Progress: { props: { type: { type: "'line' | 'circle'", default: "'line'", description: '进度条类型。' }, status: { type: "'default' | 'success' | 'warning' | 'danger'", default: "'default'", description: '语义状态。' }, color: { type: 'string', description: '自定义进度颜色。' }, strokeWidth: { type: 'number', default: '7', description: '线条宽度。' }, size: { type: 'number', default: '120', description: '环形进度尺寸。' }, striped: { type: 'boolean', default: 'false', description: '显示条纹。' }, animated: { type: 'boolean', default: 'false', description: '启用条纹动画。' }, format: { type: '(percent: number) => string', description: '格式化进度文字。' } }, slots: { label: '自定义标签。', format: '自定义进度文字，参数为 percent。' } },
  Breadcrumb: { props: { separator: { type: 'string', default: "'/'", description: '路径分隔符。' } }, events: { click: '点击可导航路径项，载荷为 item、index、event。' }, slots: { separator: '自定义分隔符。', item: '自定义路径项。' } },
  Tabs: { props: { orientation: { type: "'horizontal' | 'vertical'", default: "'horizontal'", description: '排列方向。' }, size: sizeProp, closable: closableProp, addable: { type: 'boolean', default: 'false', description: '显示新增入口。' } }, events: { 'update:modelValue': '当前标签变化。', change: '当前标签变化。', tabClick: '点击标签，载荷为 value、item、event。', close: '关闭标签。', add: '点击新增入口。' }, slots: { tab: '自定义标签标题。', '{value}': '对应标签内容。', extra: '标签栏附加内容。' } },
  Accordion: { events: { 'update:modelValue': '展开项变化。', change: '展开项变化。' }, slots: { header: '自定义所有条目标题，参数为 item。', icon: '自定义展开图标。', '{value}': '按 value 自定义内容。' } },
  Alert: { props: { description: { type: 'string', description: '说明内容。' }, closable: closableProp, showIcon: { type: 'boolean', default: 'true', description: '显示状态图标。' }, banner: { type: 'boolean', default: 'false', description: '横幅样式。' }, center: { type: 'boolean', default: 'false', description: '内容居中。' }, closeText: { type: 'string', description: '自定义关闭文字。' } }, events: { close: '点击关闭操作时触发。' }, slots: { icon: '自定义图标。', title: '自定义标题。', default: '说明内容。', action: '附加操作。' } },
  Empty: { props: { image: { type: 'string', description: '自定义图片地址。' }, imageSize: { type: 'number | string', default: '72', description: '图片尺寸。' } }, slots: { image: '自定义空状态图。', description: '自定义说明。', action: '建议操作。' } },
  Loading: { props: { size: sizeProp, fullscreen: { type: 'boolean', default: 'false', description: '全屏加载。' }, overlay: { type: 'boolean', default: 'false', description: '覆盖父级区域。' } }, slots: { icon: '自定义加载图标。', default: '自定义加载文字。' } },
  Toast: { props: { closable: { ...closableProp, default: 'true' }, pauseOnHover: { type: 'boolean', default: 'true', description: '悬浮时暂停自动关闭。' } }, events: { 'update:modelValue': '显示状态变化。', openChange: '显示状态变化。', action: '点击操作。', close: '关闭时触发。' }, slots: { icon: '自定义状态图标。', title: '自定义标题。', default: '说明内容。', action: '自定义操作。' } },
  Dialog: { props: { description: { type: 'string', description: '标题下说明。' }, width: { type: 'string | number', default: "'520px'", description: '对话框宽度。' }, fullscreen: { type: 'boolean', default: 'false', description: '全屏展示。' }, closable: { ...closableProp, default: 'true' }, closeOnEsc: { type: 'boolean', default: 'true', description: '按 Esc 关闭。' }, destroyOnClose: { type: 'boolean', default: 'false', description: '关闭时销毁内容。' } }, events: openEvents, slots: { title: '自定义标题。', description: '自定义说明。', close: '自定义关闭图标。', default: '主体。', footer: '操作区。' } },
  Sheet: { props: { placement: { ...placementProp, default: "'right'" }, closable: { ...closableProp, default: 'true' }, closeOnOverlay: { type: 'boolean', default: 'true', description: '点击遮罩关闭。' }, closeOnEsc: { type: 'boolean', default: 'true', description: '按 Esc 关闭。' }, destroyOnClose: { type: 'boolean', default: 'false', description: '关闭时销毁内容。' } }, events: openEvents, slots: { title: '自定义标题。', description: '自定义说明。', close: '自定义关闭图标。', default: '主体。', footer: '操作区。' } },
  Popover: { props: { placement: { ...placementProp, default: "'bottom'" }, disabled, modal: { type: 'boolean', default: 'false', description: '启用模态交互。' }, closeOnEsc: { type: 'boolean', default: 'true', description: '按 Esc 关闭。' }, closeOnOutside: { type: 'boolean', default: 'true', description: '点击外部关闭。' }, width: { type: 'string | number', default: "'320px'", description: '内容宽度。' } }, events: openEvents, slots: { trigger: '触发元素。', default: '弹出内容。', arrow: '自定义箭头。' } },
  Tooltip: { props: { modelValue: { ...modelValue, type: 'boolean' }, placement: { ...placementProp, default: "'top'" }, disabled }, events: { 'update:modelValue': '显示状态变化。', openChange: '显示状态变化。' }, slots: { default: '触发元素。', content: '提示内容。' } },
  DropdownMenu: { props: { modelValue: { ...modelValue, type: 'boolean' }, placement: { ...placementProp, default: "'bottom'" }, disabled }, events: { 'update:modelValue': '打开状态变化。', openChange: '打开状态变化。', select: '选择菜单项，载荷为 key 与 item。' }, slots: { trigger: '触发元素。', label: '分组标签。', item: '自定义菜单项。' } },
  Notification: { events: { 'update:modelValue': '显示状态变化。', openChange: '显示状态变化。', close: '关闭时触发。' }, slots: { icon: '自定义状态图标。', title: '自定义标题。', default: '说明内容。', action: '附加操作。' } },
  Popconfirm: { props: { modelValue: { ...modelValue, type: 'boolean' }, loading: { type: 'boolean', default: 'false', description: '确认处理中并禁用按钮。' }, placement: { ...placementProp, default: "'bottom'" } }, events: { 'update:modelValue': '打开状态变化。', openChange: '打开状态变化。', confirm: '确认，载荷为 MouseEvent。', cancel: '取消，载荷为 MouseEvent。' }, slots: { trigger: '触发元素。', icon: '自定义图标。', title: '自定义标题。', description: '自定义说明。' } },
  Steps: { props: { size: sizeProp }, events: { 'update:modelValue': '当前步骤变化。', change: '点击步骤，载荷为序号和条目。' }, slots: { icon: '自定义步骤图标。', item: '自定义步骤内容。' } },
  AutoComplete: { props: { readonly: readonlyProp, clearable: clearableProp, loading: { type: 'boolean', default: 'false', description: '加载态。' }, emptyText: { type: 'string', default: "'暂无匹配项'", description: '无匹配项提示。' }, size: sizeProp, filterOption: { type: '(query, option) => boolean', description: '自定义过滤。' } }, events: { 'update:modelValue': '输入值变化。', input: '每次输入。', change: '选择或清空后触发。', select: '选择建议项。', search: '搜索词变化。', clear: '清空。', focus: '获得焦点。', blur: '失去焦点。', openChange: '建议面板状态变化。' } },
  Cascader: { props: { readonly: readonlyProp, clearable: clearableProp, searchable: { type: 'boolean', default: 'false', description: '搜索完整路径。' }, loading: { type: 'boolean', default: 'false', description: '加载态。' }, showPath: { type: 'boolean', default: 'true', description: '显示完整路径。' }, separator: { type: 'string', default: "' / '", description: '路径分隔符。' }, changeOnSelect: { type: 'boolean', default: 'false', description: '选择任意层级即提交。' }, size: sizeProp, emptyText: { type: 'string', default: "'暂无数据'", description: '空状态文字。' }, filterOption: { type: '(query, path) => boolean', description: '自定义路径过滤。' } }, events: { 'update:modelValue': '路径变化。', change: '路径提交。', clear: '清空。', search: '搜索词变化。', focus: '获得焦点。', blur: '失去焦点。', openChange: '面板状态变化。' }, slots: { option: '自定义搜索结果。', empty: '自定义空状态。' } },
  InputNumber: { props: { readonly: readonlyProp, controls: { type: 'boolean', default: 'true', description: '显示步进控制。' }, size: sizeProp, placeholder: { type: 'string', description: '输入提示。' } }, events: { 'update:modelValue': '数值变化。', input: '输入时触发。', change: '提交或步进时触发。', focus: '获得焦点。', blur: '失去焦点。' } }
}

function enhanceManifest(item: BaseComponentManifest): BaseComponentManifest {
  const enhancement = manifestEnhancements[item.name]
  if (!enhancement) return item
  const props = { ...item.props, ...enhancement.props }
  // 兼容别名继续由实现接受，但新文档只展示统一后的公共命名。
  if (['Sheet', 'Popover', 'Tooltip'].includes(item.name)) delete props.side
  if (item.name === 'Badge') delete props.removable
  if (item.name === 'Card') delete props.interactive
  if (item.name === 'Steps') delete props.small
  return { ...item, props, events: enhancement.events ? { ...item.events, ...enhancement.events } : item.events, slots: enhancement.slots ? { ...item.slots, ...enhancement.slots } : item.slots }
}

export const baseComponentManifests: BaseComponentManifest[] = [
  ...coreBaseComponentManifests,
  ...supplementalComponentManifests
].map(enhanceManifest)

export const baseComponentCategories: { value: BaseComponentCategory | 'all'; label: string }[] = [
  { value: 'all', label: '全部' }, { value: 'action', label: '操作' }, { value: 'form', label: '表单' },
  { value: 'data-display', label: '数据展示' }, { value: 'navigation', label: '导航' }, { value: 'feedback', label: '反馈' },
  { value: 'overlay', label: '浮层' }, { value: 'disclosure', label: '展开收起' }, { value: 'layout', label: '布局' }
]

export function getBaseComponentManifest(nameOrSlug: string): BaseComponentManifest | undefined {
  const key = nameOrSlug.toLowerCase()
  return baseComponentManifests.find((item) => item.name.toLowerCase() === key || item.slug === key)
}
