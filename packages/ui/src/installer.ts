import { computed, type App, type Component, type Plugin } from 'vue'
import ConfigProvider from './config-provider/ConfigProvider.vue'
import { polarisLocaleKey } from './locale/context'
import { zhCN } from './locale/zh-cn'
import type { PolarisLocale } from './locale/types'
import Accordion from './accordion/Accordion.vue'
import Alert from './alert/Alert.vue'
import Avatar from './avatar/Avatar.vue'
import Badge from './badge/Badge.vue'
import Breadcrumb from './breadcrumb/Breadcrumb.vue'
import Button from './button/Button.vue'
import ButtonGroup from './button-group/ButtonGroup.vue'
import { ButtonGroupSeparator, ButtonGroupText } from './button-group/parts'
import Card from './card/Card.vue'
import Checkbox from './checkbox/Checkbox.vue'
import Collapsible from './collapsible/Collapsible.vue'
import Command from './command/Command.vue'
import Dialog from './dialog/Dialog.vue'
import DropdownMenu from './dropdown-menu/DropdownMenu.vue'
import Empty from './feedback/Empty.vue'
import Loading from './feedback/Loading.vue'
import FormItem from './form/FormItem.vue'
import Input from './input/Input.vue'
import InputOtp from './input-otp/InputOtp.vue'
import ActionBar from './layout/ActionBar.vue'
import BusinessPage from './layout/BusinessPage.vue'
import FormDialog from './layout/FormDialog.vue'
import PageHeader from './layout/PageHeader.vue'
import SearchPanel from './layout/SearchPanel.vue'
import Pagination from './pagination/Pagination.vue'
import Popover from './popover/Popover.vue'
import Progress from './progress/Progress.vue'
import RadioGroup from './radio-group/RadioGroup.vue'
import RangeCalendar from './range-calendar/RangeCalendar.vue'
import ScrollArea from './scroll-area/ScrollArea.vue'
import Select from './select/Select.vue'
import Separator from './separator/Separator.vue'
import Sheet from './sheet/Sheet.vue'
import Shimmer from './shimmer/Shimmer.vue'
import Sidebar from './sidebar/Sidebar.vue'
import SidebarProvider from './sidebar/SidebarProvider.vue'
import {
  SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarInset, SidebarInput, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton,
  SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarRail,
  SidebarSeparator, SidebarTrigger
} from './sidebar/parts'
import Skeleton from './skeleton/Skeleton.vue'
import Slider from './slider/Slider.vue'
import Switch from './switch/Switch.vue'
import Table from './table/Table.vue'
import Tabs from './tabs/Tabs.vue'
import Tag from './tag/Tag.vue'
import Textarea from './textarea/Textarea.vue'
import Toast from './toast/Toast.vue'
import Toggle from './toggle/Toggle.vue'
import ToggleGroup from './toggle-group/ToggleGroup.vue'
import Tooltip from './tooltip/Tooltip.vue'
import { Affix, BackTop, Link, Space, Typography, Watermark } from './extended/general'
import {
  AutoComplete, Cascader, ColorPicker, DatePicker, Form, InputNumber, InputTag, Mention,
  Rate, TimePicker, Transfer, TreeSelect, Upload
} from './extended/data-entry'
import {
  Calendar, Carousel, Comment, Descriptions, Image, List, OverflowList, Statistic, Timeline, Tree
} from './extended/data-display'
import { Anchor, Grid, Menu, Notification, Popconfirm, Result, Steps } from './extended/navigation-feedback'
import { polarisComponentNames, type PolarisComponentName } from './component-names'

export interface PolarisInstallOptions {
  /** 全局组件名前缀。默认无前缀；传入 `Pl` 后使用 `<PlButton />`。 */
  prefix?: string
  /** Application-wide component locale. Defaults to zh-CN for backwards compatibility. */
  locale?: PolarisLocale
}

const componentRegistry: Record<PolarisComponentName, Component> = {
  ConfigProvider, Accordion, Alert, Avatar, Badge, Breadcrumb, Button, ButtonGroup, ButtonGroupSeparator,
  ButtonGroupText, Card, Checkbox, Collapsible, Command, Dialog, DropdownMenu, Empty, FormItem,
  Input, InputOtp, Loading, Pagination, Popover, Progress, RadioGroup, RangeCalendar, ScrollArea,
  Select, Separator, Sheet, Shimmer, Sidebar, SidebarProvider, SidebarContent, SidebarFooter,
  SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarInput,
  SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub,
  SidebarMenuSubButton, SidebarMenuSubItem, SidebarRail, SidebarSeparator, SidebarTrigger, Skeleton,
  Slider, Switch, Table, Tabs, Tag, Textarea, Toast, Toggle, ToggleGroup, Tooltip, ActionBar,
  BusinessPage, FormDialog, PageHeader, SearchPanel, Affix, BackTop, Link, Space, Typography,
  Watermark, AutoComplete, Cascader, ColorPicker, DatePicker, Form, InputNumber, InputTag, Mention,
  Rate, TimePicker, Transfer, TreeSelect, Upload, Calendar, Carousel, Comment, Descriptions, Image,
  List, OverflowList, Statistic, Timeline, Tree, Anchor, Grid, Menu, Notification, Popconfirm, Result,
  Steps
}

/**
 * Vue 全量安装插件。适合内部平台、原型和不关心首屏体积的应用。
 * 生产业务默认推荐从 `@polaris/ui` 使用命名导入。
 */
export const PolarisUI: Plugin<[PolarisInstallOptions?]> = {
  install(app: App, options: PolarisInstallOptions = {}) {
    const prefix = options.prefix ?? ''
    app.provide(polarisLocaleKey, computed(() => options.locale ?? zhCN))
    for (const name of polarisComponentNames) {
      app.component(`${prefix}${name}`, componentRegistry[name])
    }
  }
}

export default PolarisUI
