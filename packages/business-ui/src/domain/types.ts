import { z } from 'zod'

/** 领域 ID 使用具名类型，避免把任意字符串误当作 CustomerId。 */
export const customerIdSchema = z.string().min(1).brand<'CustomerId'>()
export type CustomerId = z.infer<typeof customerIdSchema>

export const productIdSchema = z.string().min(1).brand<'ProductId'>()
export type ProductId = z.infer<typeof productIdSchema>

export interface CustomerSummary {
  id: CustomerId
  name: string
  code: string
  status: 'active' | 'inactive'
}

export interface ProductSummary {
  id: ProductId
  name: string
  model: string
}

/** 授权状态：整个系统统一取值，展示与筛选共用。 */
export type AuthorizationStatusValue = 'authorized' | 'pending' | 'revoked' | 'expired'
