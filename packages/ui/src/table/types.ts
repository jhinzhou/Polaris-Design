/** 表格列定义。业务侧通过配置驱动，避免手写 <td>。 */
export interface TableColumn<Row = Record<string, unknown>> {
  /** 数据字段名，同时作为 cell 具名插槽的 key。 */
  key: string
  title: string
  width?: number | string
  minWidth?: number | string
  align?: 'left' | 'center' | 'right'
  fixed?: 'left' | 'right'
  ellipsis?: boolean
  sortable?: boolean | ((a: Row, b: Row) => number)
  sortDirections?: Array<'ascend' | 'descend'>
  /** 简单文本格式化；复杂渲染用 #cell-<key> 插槽。 */
  formatter?: (value: unknown, row: Row) => string
}
