import { reactive, ref } from 'vue'
import {
  queryAuthorizations,
  revokeAuthorization,
  type AuthorizationRecord,
  type CustomerId,
  type ProductId,
  type AuthorizationStatusValue
} from '@polaris/business-ui'

export interface ListFilters {
  customerId: CustomerId | null
  productId: ProductId | null
  status: AuthorizationStatusValue | 'all'
}

const PAGE_SIZE = 5

/** 授权列表页的状态与行为。页面组件只消费它，不碰数据接口。 */
export function useAuthorizationList() {
  const filters = reactive<ListFilters>({ customerId: null, productId: null, status: 'all' })
  const rows = ref<AuthorizationRecord[]>([])
  const total = ref(0)
  const page = ref(1)
  const loading = ref(false)

  async function fetch() {
    loading.value = true
    try {
      const res = await queryAuthorizations({ ...filters, page: page.value, pageSize: PAGE_SIZE })
      rows.value = res.list
      total.value = res.total
    } finally {
      loading.value = false
    }
  }
  function search() {
    page.value = 1
    fetch()
  }
  function reset() {
    filters.customerId = null
    filters.productId = null
    filters.status = 'all'
    search()
  }
  function changePage(p: number) {
    page.value = p
    fetch()
  }
  async function revoke(id: string) {
    await revokeAuthorization(id)
    fetch()
  }

  return { filters, rows, total, page, loading, pageSize: PAGE_SIZE, fetch, search, reset, changePage, revoke }
}
