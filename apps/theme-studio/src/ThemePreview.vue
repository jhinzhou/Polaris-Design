<script setup lang="ts">
import { ref } from 'vue'
import { Button, Input, Select, Tag, Table, Pagination, FormItem, Empty, Loading } from '@polaris/ui'
import { AuthorizationStatus } from '@polaris/business-ui'

const text = ref('雪球科技')
const sel = ref<string | null>('a')
const page = ref(2)
const cols = [
  { key: 'name', title: '客户' },
  { key: 'product', title: '产品' },
  { key: 'status', title: '状态' }
]
const rows = [
  { name: '雪球科技', product: '温控主板', status: 'authorized' },
  { name: '北极星电子', product: '网关模块', status: 'pending' },
  { name: '蓝海物联', product: '传感器阵列', status: 'revoked' }
]
</script>

<template>
  <div style="padding: var(--polaris-spacing-lg)">
    <div class="studio__title">实时预览</div>
    <section style="display: flex; flex-direction: column; gap: var(--polaris-spacing-lg)">
      <div style="display: flex; gap: var(--polaris-spacing-sm); flex-wrap: wrap; align-items: center">
        <Button>主要按钮</Button>
        <Button variant="secondary">次要</Button>
        <Button variant="outline">描边</Button>
        <Button variant="danger">危险</Button>
        <Button :loading="true">加载中</Button>
        <Tag status="success" dot>成功</Tag>
        <Tag status="warning" dot>警告</Tag>
        <AuthorizationStatus value="authorized" />
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--polaris-spacing-md); max-width: 520px">
        <FormItem label="客户名称" required>
          <Input v-model="text" placeholder="请输入" />
        </FormItem>
        <FormItem label="产品" error="该字段必填">
          <Select v-model="sel" :options="[{ label: '温控主板', value: 'a' }, { label: '网关模块', value: 'b' }]" />
        </FormItem>
      </div>
      <Table :columns="cols" :data="rows">
        <template #cell-status="{ value }">
          <AuthorizationStatus :value="value as any" />
        </template>
      </Table>
      <Pagination v-model="page" :total="48" :page-size="10" />
      <div style="display: flex; gap: var(--polaris-spacing-xl); align-items: center">
        <Loading />
        <Empty description="空状态预览" />
      </div>
    </section>
  </div>
</template>
