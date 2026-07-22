import { z } from 'zod'
import type { ComponentManifest } from '../manifest/types'
import { productIdSchema } from '../domain/types'

export const productSelectorPropsSchema = z.object({
  modelValue: productIdSchema.nullable().optional(),
  disabled: z.boolean().default(false),
  readonly: z.boolean().default(false),
  placeholder: z.string().optional(),
  error: z.string().optional()
})

export const productSelectorManifest: ComponentManifest = {
  name: 'ProductSelector',
  description: '选择产品，输出 ProductId。产品列表由组件内部加载。',
  category: 'business-input',
  props: {
    modelValue: { type: 'ProductId | null', description: '当前选中的产品 ID' },
    disabled: { type: 'boolean', default: false, description: '是否禁用' },
    readonly: { type: 'boolean', default: false, description: '是否只读' },
    error: { type: 'string', description: '校验错误信息' }
  },
  events: {
    'update:modelValue': { payload: 'ProductId | null', description: '选中项变化' },
    change: { payload: 'ProductSummary | null', description: '选中产品完整摘要' }
  },
  usage: {
    recommended: ['授权表单产品字段', '订单产品选择', '查询条件'],
    prohibited: ['展示产品详情', '选择客户']
  },
  constraints: ['modelValue 必须为 ProductId', '不得在页面自行请求产品接口'],
  composition: { allowedParents: ['SearchPanel', 'BusinessForm', 'FormItem'] },
  examples: [
    {
      title: '授权表单中选择产品',
      kind: 'good',
      code: `<ProductSelector v-model="form.productId" />`
    }
  ],
  propsSchema: productSelectorPropsSchema
}
