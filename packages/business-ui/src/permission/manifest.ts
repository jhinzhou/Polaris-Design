import { z } from 'zod'
import type { ComponentManifest } from '../manifest/types'

export const permissionButtonPropsSchema = z.object({
  permission: z.string().optional(),
  variant: z.enum(['primary', 'secondary', 'outline', 'ghost', 'danger']).default('primary'),
  size: z.enum(['small', 'medium', 'large']).default('medium'),
  loading: z.boolean().default(false),
  disabled: z.boolean().default(false),
  fallback: z.enum(['hide', 'disable']).default('hide')
})

export const permissionButtonManifest: ComponentManifest = {
  name: 'PermissionButton',
  description: '带权限校验的操作按钮。无权限时按 fallback 隐藏或禁用。',
  category: 'business-action',
  props: {
    permission: { type: 'string', description: '所需权限码，为空则始终可用' },
    variant: { type: 'Variant', default: 'primary', description: '按钮样式' },
    fallback: { type: "'hide' | 'disable'", default: 'hide', description: '无权限时的表现' },
    loading: { type: 'boolean', default: false, description: '加载态' }
  },
  events: { click: { payload: 'MouseEvent', description: '有权限且非禁用时点击触发' } },
  usage: {
    recommended: ['需要权限控制的操作（新建/撤销/删除）', '表格行操作'],
    prohibited: ['无权限语义的普通按钮（应直接用 Button）']
  },
  constraints: ['permission 应为系统已注册的权限码', '不要用它替代普通 Button'],
  composition: { allowedParents: ['ActionBar', 'DataTableCell', 'BusinessForm', 'FormDialog'] },
  examples: [
    {
      title: '受控的撤销操作',
      kind: 'good',
      code: `<PermissionButton permission="auth:revoke" variant="danger" @click="revoke(row)">撤销</PermissionButton>`
    }
  ],
  propsSchema: permissionButtonPropsSchema
}
