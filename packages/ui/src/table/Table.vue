<script setup lang="ts" generic="Row extends Record<string, unknown>">
import { computed, ref } from 'vue'
import type { TableColumn } from './types'
import Loading from '../feedback/Loading.vue'
import Empty from '../feedback/Empty.vue'
import { useLocale } from '../locale'

const props = withDefaults(defineProps<{
  columns: TableColumn<Row>[]
  data: Row[]
  loading?: boolean
  rowKey?: keyof Row | ((row: Row) => string | number)
  emptyText?: string
  size?: 'small' | 'medium' | 'large'
  bordered?: boolean
  stripe?: boolean
  hoverable?: boolean
  showHeader?: boolean
  stickyHeader?: boolean | number
  maxHeight?: string | number
  selectable?: boolean
  selectedKeys?: Array<string | number>
  expandable?: boolean
  expandedKeys?: Array<string | number>
  expandRowByClick?: boolean
  expandAriaLabel?: string
  rowClass?: string | ((row: Row, index: number) => string | undefined)
}>(), { data: () => [], size: 'medium', hoverable: true, showHeader: true, selectedKeys: () => [], expandedKeys: () => [] })
const emit = defineEmits<{
  (e: 'update:selectedKeys', keys: Array<string | number>): void
  (e: 'selectionChange', keys: Array<string | number>, rows: Row[]): void
  (e: 'update:expandedKeys', keys: Array<string | number>): void
  (e: 'expandChange', expanded: boolean, row: Row, keys: Array<string | number>): void
  (e: 'sortChange', key: string, direction: 'ascend' | 'descend' | null): void
  (e: 'rowClick', row: Row, event: MouseEvent): void
  (e: 'rowDblclick', row: Row, event: MouseEvent): void
  (e: 'cellClick', row: Row, column: TableColumn<Row>, event: MouseEvent): void
}>()
const locale = useLocale()
const sortKey = ref<string>()
const sortDirection = ref<'ascend' | 'descend'>()
function keyOf(row: Row, index: number): string | number {
  if (typeof props.rowKey === 'function') return props.rowKey(row)
  if (props.rowKey) return row[props.rowKey] as string | number
  return index
}
function cellText(column: TableColumn<Row>, row: Row): string {
  const value = row[column.key]
  return column.formatter ? column.formatter(value, row) : value == null ? '' : String(value)
}
const displayedData = computed(() => {
  if (!sortKey.value || !sortDirection.value) return props.data
  const column = props.columns.find((item) => item.key === sortKey.value)
  if (!column) return props.data
  const factor = sortDirection.value === 'ascend' ? 1 : -1
  const compare = typeof column.sortable === 'function' ? column.sortable : (a: Row, b: Row) => String(a[column.key] ?? '').localeCompare(String(b[column.key] ?? ''), undefined, { numeric: true })
  return [...props.data].sort((a, b) => compare(a, b) * factor)
})
const allKeys = computed(() => props.data.map(keyOf))
const allSelected = computed(() => allKeys.value.length > 0 && allKeys.value.every((key) => props.selectedKeys.includes(key)))
const partiallySelected = computed(() => !allSelected.value && allKeys.value.some((key) => props.selectedKeys.includes(key)))
function select(keys: Array<string | number>) {
  const unique = [...new Set(keys)]
  emit('update:selectedKeys', unique)
  emit('selectionChange', unique, props.data.filter((row, index) => unique.includes(keyOf(row, index))))
}
function toggleRow(row: Row, index: number, checked: boolean) {
  const key = keyOf(row, index)
  select(checked ? [...props.selectedKeys, key] : props.selectedKeys.filter((item) => item !== key))
}
function toggleAll(checked: boolean) { select(checked ? allKeys.value : []) }
function toggleExpand(row: Row, index: number) {
  const key = keyOf(row, index)
  const expanded = !props.expandedKeys.includes(key)
  const keys = expanded ? [...props.expandedKeys, key] : props.expandedKeys.filter(item => item !== key)
  emit('update:expandedKeys', keys)
  emit('expandChange', expanded, row, keys)
}
function clickRow(row: Row, index: number, event: MouseEvent) { emit('rowClick', row, event); if (props.expandRowByClick && props.expandable) toggleExpand(row, index) }
function sort(column: TableColumn<Row>) {
  if (!column.sortable) return
  const directions = column.sortDirections ?? ['ascend', 'descend']
  if (sortKey.value !== column.key) { sortKey.value = column.key; sortDirection.value = directions[0] }
  else if (sortDirection.value === directions[0]) sortDirection.value = directions[1]
  else { sortKey.value = undefined; sortDirection.value = undefined }
  emit('sortChange', column.key, sortDirection.value ?? null)
}
function rowClassName(row: Row, index: number) { return typeof props.rowClass === 'function' ? props.rowClass(row, index) : props.rowClass }
defineExpose({ clearSelection: () => select([]), selectAll: (checked = true) => toggleAll(checked), clearSort: () => { sortKey.value = undefined; sortDirection.value = undefined } })
</script>

<template>
  <div class="pl-table" :class="[`pl-table--${size}`, { 'pl-table--bordered': bordered, 'pl-table--stripe': stripe, 'pl-table--hoverable': hoverable }]">
    <div class="pl-table__scroll" :style="maxHeight == null ? undefined : { maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight }">
      <table class="pl-table__el">
        <thead v-if="showHeader" :class="{ 'pl-table__head--sticky': stickyHeader }" :style="typeof stickyHeader === 'number' ? { top: `${stickyHeader}px` } : undefined">
          <tr>
            <th v-if="expandable" class="pl-table__th pl-table__expand" />
            <th v-if="selectable" class="pl-table__th pl-table__selection"><input type="checkbox" :checked="allSelected" :indeterminate.prop="partiallySelected" :aria-label="locale.aria.selectAll" @change="toggleAll(($event.target as HTMLInputElement).checked)" /></th>
            <th v-for="column in columns" :key="column.key" class="pl-table__th" :class="[column.align && `pl-table__th--${column.align}`, column.sortable && 'pl-table__th--sortable', column.fixed && `pl-table__cell--fixed-${column.fixed}`]" :style="{ width: column.width != null ? (typeof column.width === 'number' ? `${column.width}px` : column.width) : undefined, minWidth: column.minWidth != null ? (typeof column.minWidth === 'number' ? `${column.minWidth}px` : column.minWidth) : undefined }" @click="sort(column)">
              <slot :name="`header-${column.key}`" :column="column">{{ column.title }}</slot><span v-if="column.sortable" class="pl-table__sort">{{ sortKey === column.key ? (sortDirection === 'ascend' ? '↑' : '↓') : '↕' }}</span>
            </th>
          </tr>
        </thead>
        <tbody v-if="!loading && displayedData.length">
          <template v-for="(row, index) in displayedData" :key="keyOf(row, index)">
            <tr class="pl-table__row" :class="rowClassName(row, index)" @click="clickRow(row, index, $event)" @dblclick="emit('rowDblclick', row, $event)">
              <td v-if="expandable" class="pl-table__td pl-table__expand"><button type="button" :aria-label="expandAriaLabel ?? (expandedKeys.includes(keyOf(row, index)) ? locale.aria.collapse : locale.aria.expand)" :aria-expanded="expandedKeys.includes(keyOf(row, index))" @click.stop="toggleExpand(row, index)">{{ expandedKeys.includes(keyOf(row, index)) ? '−' : '+' }}</button></td>
              <td v-if="selectable" class="pl-table__td pl-table__selection"><input type="checkbox" :checked="selectedKeys.includes(keyOf(row, index))" :aria-label="locale.aria.selectRow(index + 1)" @click.stop @change="toggleRow(row, index, ($event.target as HTMLInputElement).checked)" /></td>
              <td v-for="column in columns" :key="column.key" class="pl-table__td" :class="[column.align && `pl-table__td--${column.align}`, column.ellipsis && 'pl-table__cell--ellipsis', column.fixed && `pl-table__cell--fixed-${column.fixed}`]" :title="column.ellipsis ? cellText(column, row) : undefined" @click="emit('cellClick', row, column, $event)">
                <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]" :index="index" :column="column">{{ cellText(column, row) }}</slot>
              </td>
            </tr>
            <tr v-if="expandable && expandedKeys.includes(keyOf(row, index))" class="pl-table__expanded-row"><td :colspan="columns.length + (selectable ? 1 : 0) + 1"><slot name="expand" :row="row" :index="index" /></td></tr>
          </template>
        </tbody>
      </table>
    </div>
    <div v-if="loading" class="pl-table__state"><slot name="loading"><Loading /></slot></div>
    <div v-else-if="!displayedData.length" class="pl-table__state"><slot name="empty"><Empty :description="emptyText" /></slot></div>
    <footer v-if="$slots.footer" class="pl-table__footer"><slot name="footer" /></footer>
  </div>
</template>
