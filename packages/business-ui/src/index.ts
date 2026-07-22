// 领域类型与服务
export * from './domain/types'
export { queryCustomers, queryProducts } from './domain/service'
export type { CustomerQuery } from './domain/service'
export { queryAuthorizations, revokeAuthorization } from './domain/authorization'
export type {
  AuthorizationRecord,
  AuthorizationQuery,
  Paged
} from './domain/authorization'

// 业务原子组件
export { default as CustomerSelector } from './customer-selector/CustomerSelector.vue'
export { default as ProductSelector } from './product-selector/ProductSelector.vue'
export { default as AuthorizationStatus } from './authorization-status/AuthorizationStatus.vue'
export { default as PermissionButton } from './permission/PermissionButton.vue'

// 权限上下文
export { providePermissions, useHasPermission } from './permission/context'

// AI 契约层
export * from './manifest/index'
