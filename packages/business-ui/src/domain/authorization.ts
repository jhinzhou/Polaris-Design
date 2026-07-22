import type { AuthorizationStatusValue, CustomerId, ProductId } from './types'

/** 授权记录。展示、查询、编辑共用同一结构。 */
export interface AuthorizationRecord {
  id: string
  customerId: CustomerId
  customerName: string
  productId: ProductId
  productName: string
  status: AuthorizationStatusValue
  quantity: number
  createdAt: string
}

export interface AuthorizationQuery {
  customerId?: CustomerId | null
  productId?: ProductId | null
  status?: AuthorizationStatusValue | 'all'
  page?: number
  pageSize?: number
}

export interface Paged<T> {
  list: T[]
  total: number
}

const ALL: AuthorizationRecord[] = [
  { id: 'a1', customerId: 'c1' as CustomerId, customerName: '雪球科技', productId: 'p1' as ProductId, productName: '温控主板', status: 'authorized', quantity: 500, createdAt: '2026-06-01' },
  { id: 'a2', customerId: 'c2' as CustomerId, customerName: '北极星电子', productId: 'p2' as ProductId, productName: '网关模块', status: 'pending', quantity: 120, createdAt: '2026-06-04' },
  { id: 'a3', customerId: 'c1' as CustomerId, customerName: '雪球科技', productId: 'p3' as ProductId, productName: '传感器阵列', status: 'revoked', quantity: 80, createdAt: '2026-06-09' },
  { id: 'a4', customerId: 'c4' as CustomerId, customerName: '蓝海物联', productId: 'p1' as ProductId, productName: '温控主板', status: 'expired', quantity: 300, createdAt: '2026-05-21' },
  { id: 'a5', customerId: 'c4' as CustomerId, customerName: '蓝海物联', productId: 'p2' as ProductId, productName: '网关模块', status: 'authorized', quantity: 220, createdAt: '2026-06-12' },
  { id: 'a6', customerId: 'c2' as CustomerId, customerName: '北极星电子', productId: 'p3' as ProductId, productName: '传感器阵列', status: 'authorized', quantity: 60, createdAt: '2026-06-15' }
]

const delay = <T,>(v: T) => new Promise<T>((r) => setTimeout(() => r(v), 300))

/** 查询授权列表（分页 + 过滤）。页面禁止自行 fetch，一律走此服务。 */
export async function queryAuthorizations(q: AuthorizationQuery = {}): Promise<Paged<AuthorizationRecord>> {
  let list = ALL.filter((r) => {
    if (q.customerId && r.customerId !== q.customerId) return false
    if (q.productId && r.productId !== q.productId) return false
    if (q.status && q.status !== 'all' && r.status !== q.status) return false
    return true
  })
  const total = list.length
  const page = q.page ?? 1
  const size = q.pageSize ?? 5
  list = list.slice((page - 1) * size, page * size)
  return delay({ list, total })
}

/** 撤销授权（mock）。 */
export async function revokeAuthorization(id: string): Promise<void> {
  const rec = ALL.find((r) => r.id === id)
  if (rec) rec.status = 'revoked'
  return delay(undefined)
}
