/**
 * 全量注册与自动按需解析器共用的公开组件名。
 * 顶层组件来自 Manifest；复合组件 parts 与兼容布局在末尾显式列出。
 */
export const polarisComponentNames = [
  'ConfigProvider', 'Button', 'Toggle', 'ToggleGroup', 'Input', 'Textarea', 'Select', 'Checkbox', 'RadioGroup',
  'Switch', 'Slider', 'InputOtp', 'FormItem', 'Badge', 'Avatar', 'Card', 'Table', 'Skeleton',
  'Progress', 'Separator', 'Breadcrumb', 'Pagination', 'Tabs', 'Alert', 'Empty', 'Loading',
  'Toast', 'Dialog', 'Sheet', 'Popover', 'Tooltip', 'DropdownMenu', 'Command', 'Accordion',
  'Collapsible', 'ButtonGroup', 'RangeCalendar', 'ScrollArea', 'Sidebar', 'Shimmer', 'Tag',
  'PageHeader', 'Affix', 'Anchor', 'AutoComplete', 'BackTop', 'Calendar', 'Carousel', 'Cascader',
  'ColorPicker', 'Comment', 'DatePicker', 'Descriptions', 'Form', 'Grid', 'Image', 'InputNumber',
  'InputTag', 'Link', 'List', 'Mention', 'Menu', 'Notification', 'OverflowList', 'Popconfirm',
  'Rate', 'Result', 'Space', 'Statistic', 'Steps', 'TimePicker', 'Timeline', 'Transfer', 'Tree',
  'TreeSelect', 'Typography', 'Upload', 'Watermark',
  'ButtonGroupSeparator', 'ButtonGroupText', 'SidebarProvider', 'SidebarContent', 'SidebarFooter',
  'SidebarGroup', 'SidebarGroupContent', 'SidebarGroupLabel', 'SidebarHeader', 'SidebarInset',
  'SidebarInput', 'SidebarMenu', 'SidebarMenuAction', 'SidebarMenuBadge', 'SidebarMenuButton',
  'SidebarMenuItem', 'SidebarMenuSub', 'SidebarMenuSubButton', 'SidebarMenuSubItem', 'SidebarRail',
  'SidebarSeparator', 'SidebarTrigger', 'BusinessPage', 'SearchPanel', 'ActionBar', 'FormDialog'
] as const

export type PolarisComponentName = (typeof polarisComponentNames)[number]

export const polarisComponentNameSet: ReadonlySet<string> = new Set(polarisComponentNames)
