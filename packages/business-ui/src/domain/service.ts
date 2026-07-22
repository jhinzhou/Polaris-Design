import type { CustomerId, CustomerSummary, ProductId, ProductSummary } from './types'

/**
 * 领域数据服务（此处为 mock）。业务组件内部统一走这里，
 * 页面禁止自行 fetch/axios —— 查询、分页、权限、状态过滤都封装在组件内。
 * 真实项目替换实现即可，组件与页面无感。
 */

const CUSTOMERS: CustomerSummary[] = [
  { id: 'c1' as CustomerId, name: '雪球科技', code: 'XQ001', status: 'active' },
  { id: 'c2' as CustomerId, name: '北极星电子', code: 'BJX02', status: 'active' },
  { id: 'c3' as CustomerId, name: '恒温智能', code: 'HW003', status: 'inactive' },
  { id: 'c4' as CustomerId, name: '蓝海物联', code: 'LH004', status: 'active' }
]

const PRODUCTS: ProductSummary[] = [
  { id: 'p1' as ProductId, name: '温控主板', model: 'TC-100' },
  { id: 'p2' as ProductId, name: '网关模块', model: 'GW-200' },
  { id: 'p3' as ProductId, name: '传感器阵列', model: 'SA-300' }
]

const delay = <T,>(v: T) => new Promise<T>((r) => setTimeout(() => r(v), 200))

export interface CustomerQuery {
  keyword?: string
  status?: 'active' | 'all'
}

export async function queryCustomers(q: CustomerQuery = {}): Promise<CustomerSummary[]> {
  let list = CUSTOMERS
  if (q.status !== 'all') list = list.filter((c) => c.status === 'active')
  if (q.keyword) {
    const kw = q.keyword.toLowerCase()
    list = list.filter((c) => c.name.toLowerCase().includes(kw) || c.code.toLowerCase().includes(kw))
  }
  return delay(list)
}

export async function queryProducts(keyword?: string): Promise<ProductSummary[]> {
  let list = PRODUCTS
  if (keyword) {
    const kw = keyword.toLowerCase()
    list = list.filter((p) => p.name.toLowerCase().includes(kw) || p.model.toLowerCase().includes(kw))
  }
  return delay(list)
}
