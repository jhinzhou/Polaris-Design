import type {} from './global-components'

// 契约类型
export * from './types'
export type { TableColumn } from './table/types'
export { zhCN, enUS, useLocale } from './locale'
export type { PolarisLocale } from './locale'

// 基础组件
export { default as Button } from './button/Button.vue'
export { default as ConfigProvider } from './config-provider/ConfigProvider.vue'
export { default as Input } from './input/Input.vue'
export { default as Select } from './select/Select.vue'
export { default as Tag } from './tag/Tag.vue'
export { default as Empty } from './feedback/Empty.vue'
export { default as Loading } from './feedback/Loading.vue'
export { default as Pagination } from './pagination/Pagination.vue'
export { default as Dialog } from './dialog/Dialog.vue'
export { default as FormItem } from './form/FormItem.vue'
export { default as Table } from './table/Table.vue'
export { default as Accordion } from './accordion/Accordion.vue'
export type { AccordionItemData } from './accordion/Accordion.vue'
export { default as Alert } from './alert/Alert.vue'
export { default as Avatar } from './avatar/Avatar.vue'
export { default as Badge } from './badge/Badge.vue'
export { default as Breadcrumb } from './breadcrumb/Breadcrumb.vue'
export type { BreadcrumbItem } from './breadcrumb/Breadcrumb.vue'
export { default as Card } from './card/Card.vue'
export { default as Checkbox } from './checkbox/Checkbox.vue'
export { default as Collapsible } from './collapsible/Collapsible.vue'
export { default as Command } from './command/Command.vue'
export type { CommandItem } from './command/Command.vue'
export { default as DropdownMenu } from './dropdown-menu/DropdownMenu.vue'
export type { DropdownMenuItemData } from './dropdown-menu/DropdownMenu.vue'
export { default as InputOtp } from './input-otp/InputOtp.vue'
export { default as Popover } from './popover/Popover.vue'
export { default as Progress } from './progress/Progress.vue'
export { default as RadioGroup } from './radio-group/RadioGroup.vue'
export { default as Separator } from './separator/Separator.vue'
export { default as Sheet } from './sheet/Sheet.vue'
export { default as Skeleton } from './skeleton/Skeleton.vue'
export { default as Slider } from './slider/Slider.vue'
export { default as Switch } from './switch/Switch.vue'
export { default as Tabs } from './tabs/Tabs.vue'
export type { TabItem } from './tabs/Tabs.vue'
export { default as Textarea } from './textarea/Textarea.vue'
export { default as Toast } from './toast/Toast.vue'
export { default as Toggle } from './toggle/Toggle.vue'
export { default as ToggleGroup } from './toggle-group/ToggleGroup.vue'
export type { ToggleGroupItem } from './toggle-group/ToggleGroup.vue'
export { default as Tooltip } from './tooltip/Tooltip.vue'
export { default as ButtonGroup } from './button-group/ButtonGroup.vue'
export { ButtonGroupSeparator, ButtonGroupText } from './button-group/parts'
export { default as RangeCalendar } from './range-calendar/RangeCalendar.vue'
export type { DateRangeValue } from './range-calendar/RangeCalendar.vue'
export { default as ScrollArea } from './scroll-area/ScrollArea.vue'
export { default as Shimmer } from './shimmer/Shimmer.vue'
export { default as Sidebar } from './sidebar/Sidebar.vue'
export { default as SidebarProvider } from './sidebar/SidebarProvider.vue'
export { useSidebar } from './sidebar/context'
export type { SidebarContextValue } from './sidebar/context'
export {
  SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarInset, SidebarInput, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton,
  SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarRail,
  SidebarSeparator, SidebarTrigger
} from './sidebar/parts'

// 完整基础能力（对齐成熟企业组件库的通用、录入、展示、导航与反馈覆盖面）
export { Affix, BackTop, Link, Space, Typography, Watermark } from './extended/general'
export {
  AutoComplete, Cascader, ColorPicker, DatePicker, Form, InputNumber, InputTag, Mention,
  Rate, TimePicker, Transfer, TreeSelect, Upload
} from './extended/data-entry'
export type { OptionItem, TransferItem, TreeOption } from './extended/data-entry'
export {
  Calendar, Carousel, Comment, Descriptions, Image, List, OverflowList, Statistic, Timeline, Tree
} from './extended/data-display'
export type { DescriptionItem, ListItem, TimelineItem } from './extended/data-display'
export { Anchor, Grid, Menu, Notification, Popconfirm, Result, Steps } from './extended/navigation-feedback'
export type { AnchorItem, MenuItem, StepItem } from './extended/navigation-feedback'

// 布局组件
export { default as BusinessPage } from './layout/BusinessPage.vue'
export { default as PageHeader } from './layout/PageHeader.vue'
export { default as SearchPanel } from './layout/SearchPanel.vue'
export { default as ActionBar } from './layout/ActionBar.vue'
export { default as FormDialog } from './layout/FormDialog.vue'

// 组合式
export { useClickOutside } from './composables/useClickOutside'

// shadcn-vue 兼容工具（复制 shadcn-vue 组件即用）
export { cn } from './lib/utils'

// 组件目录与 AI 可读契约
export * from './manifest'

// Vue 全量安装与公共组件清单
export { PolarisUI } from './installer'
export type { PolarisInstallOptions } from './installer'
export { polarisComponentNames } from './component-names'
export type { PolarisComponentName } from './component-names'
export { default } from './installer'
