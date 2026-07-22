<script setup lang="ts">
import { onMounted } from 'vue'
import {
  BusinessPage, PageHeader, SearchPanel, ActionBar, FormItem,
  Select, Table, Pagination, Button, type TableColumn
} from '@polaris/ui'
import {
  CustomerSelector, ProductSelector, AuthorizationStatus, PermissionButton,
  type AuthorizationRecord
} from '@polaris/business-ui'
import { useAuthorizationList } from './useAuthorizationList'

defineProps<{ dark: boolean }>()
defineEmits<{ (e: 'toggleTheme'): void }>()

const list = useAuthorizationList()
onMounted(list.fetch)

const STATUS_OPTIONS = [
  { label: '全部状态', value: 'all' },
  { label: '已授权', value: 'authorized' },
  { label: '待授权', value: 'pending' },
  { label: '已撤销', value: 'revoked' },
  { label: '已过期', value: 'expired' }
]

const columns: TableColumn<AuthorizationRecord>[] = [
  { key: 'customerName', title: '客户' },
  { key: 'productName', title: '产品' },
  { key: 'quantity', title: '授权数量', align: 'right' },
  { key: 'createdAt', title: '创建时间' },
  { key: 'status', title: '状态' },
  { key: 'actions', title: '操作', align: 'right', width: 120 }
]
</script>

<template>
  <BusinessPage>
    <template #header>
      <PageHeader title="客户授权列表" subtitle="使用 Polaris 能力系统重构：无 CSS · 无原始 HTML · 不直连 UI 库 · 不直连接口">
        <template #extra>
          <Button variant="secondary" @click="$emit('toggleTheme')">
            {{ dark ? '切到亮色' : '切到暗色' }}
          </Button>
        </template>
      </PageHeader>
    </template>

    <SearchPanel @search="list.search" @reset="list.reset">
      <FormItem label="客户">
        <CustomerSelector v-model="list.filters.customerId" />
      </FormItem>
      <FormItem label="产品">
        <ProductSelector v-model="list.filters.productId" />
      </FormItem>
      <FormItem label="状态">
        <Select v-model="list.filters.status" :options="STATUS_OPTIONS" />
      </FormItem>
      <template #actions="{ search, reset }">
        <Button variant="secondary" @click="reset">重置</Button>
        <Button @click="search">查询</Button>
      </template>
    </SearchPanel>

    <ActionBar>
      <template #left>共 {{ list.total.value }} 条授权记录</template>
      <template #right>
        <PermissionButton permission="auth:create">新建授权</PermissionButton>
      </template>
    </ActionBar>

    <Table :columns="columns" :data="list.rows.value" :loading="list.loading.value" row-key="id">
      <template #cell-status="{ row }">
        <AuthorizationStatus :value="(row as AuthorizationRecord).status" />
      </template>
      <template #cell-actions="{ row }">
        <PermissionButton
          permission="auth:revoke"
          variant="danger"
          size="small"
          :disabled="(row as AuthorizationRecord).status === 'revoked'"
          @click="list.revoke((row as AuthorizationRecord).id)"
        >撤销</PermissionButton>
      </template>
    </Table>

    <Pagination
      :model-value="list.page.value"
      :total="list.total.value"
      :page-size="list.pageSize"
      @update:model-value="list.changePage"
    />
  </BusinessPage>
</template>
