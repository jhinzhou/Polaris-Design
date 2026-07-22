import type { ComponentManifest } from '../manifest/types'
import { customerSelectorPropsSchema } from './schema'

export const customerSelectorManifest: ComponentManifest = {
  name: 'CustomerSelector',
  description: '选择系统中的客户，输出 CustomerId。查询、分页、权限与状态过滤均封装在组件内部。',
  category: 'business-input',
  props: {
    modelValue: { type: 'CustomerId | null', description: '当前选中的客户 ID' },
    status: { type: "'active' | 'all'", default: 'active', description: '客户状态过滤范围' },
    disabled: { type: 'boolean', default: false, description: '是否禁用' },
    readonly: { type: 'boolean', default: false, description: '是否只读（展示态必须为 true）' },
    error: { type: 'string', description: '校验错误信息' }
  },
  events: {
    'update:modelValue': { payload: 'CustomerId | null', description: '选中项变化' },
    change: { payload: 'CustomerSummary | null', description: '选中客户的完整摘要' }
  },
  usage: {
    recommended: ['客户查询条件', '客户授权表单', '订单客户选择'],
    prohibited: ['展示客户详细信息', '选择供应商', '直接用作文本输入框']
  },
  constraints: [
    '禁止使用 CustomerId 以外的值作为 modelValue',
    '查询客户时不得在页面中自行调用客户接口',
    '只读场景必须设置 readonly=true'
  ],
  composition: {
    allowedParents: ['SearchPanel', 'BusinessForm', 'FormItem'],
    prohibitedParents: ['DataTableCell'],
    allowedChildren: []
  },
  examples: [
    {
      title: '在查询条件中选择客户',
      kind: 'good',
      code: `<CustomerSelector v-model="form.customerId" status="active" @change="handleCustomerChange" />`
    },
    {
      title: '页面自行请求客户数据再塞给普通 Select',
      kind: 'bad',
      reason: '应使用 CustomerSelector：客户查询、分页、权限和状态过滤已封装在组件内部。',
      code: `<Select :options="customers" />`
    }
  ],
  propsSchema: customerSelectorPropsSchema
}
