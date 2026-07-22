import { z } from 'zod'
import type { ComponentManifest } from '../manifest/types'

export const authorizationStatusPropsSchema = z.object({
  value: z.enum(['authorized', 'pending', 'revoked', 'expired'])
})

export const authorizationStatusManifest: ComponentManifest = {
  name: 'AuthorizationStatus',
  description: '以统一的颜色与文案展示授权状态标记。',
  category: 'business-display',
  props: {
    value: {
      type: "'authorized' | 'pending' | 'revoked' | 'expired'",
      required: true,
      description: '授权状态值'
    }
  },
  events: {},
  usage: {
    recommended: ['表格状态列', '详情页状态展示'],
    prohibited: ['作为可点击的操作按钮', '承载状态之外的信息']
  },
  constraints: ['只读展示，不产生交互', '状态取值必须来自 AuthorizationStatusValue'],
  composition: { allowedParents: ['DataTableCell', 'BusinessForm', 'PageHeader'] },
  examples: [
    { title: '表格状态列', kind: 'good', code: `<AuthorizationStatus :value="row.status" />` }
  ],
  propsSchema: authorizationStatusPropsSchema
}
