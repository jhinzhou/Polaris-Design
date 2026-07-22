import { z } from 'zod'
import { customerIdSchema } from '../domain/types'

/** CustomerSelector props 的可校验 Schema。AI/DSL 生成的 props 进入代码前先过它。 */
export const customerSelectorPropsSchema = z.object({
  modelValue: customerIdSchema.nullable().optional(),
  status: z.enum(['active', 'all']).default('active'),
  disabled: z.boolean().default(false),
  readonly: z.boolean().default(false),
  placeholder: z.string().optional(),
  error: z.string().optional()
})

export type CustomerSelectorProps = z.input<typeof customerSelectorPropsSchema>
