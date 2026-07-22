import type { Component } from 'vue'
import type { ComponentManifest } from './types'
import CustomerSelector from '../customer-selector/CustomerSelector.vue'
import ProductSelector from '../product-selector/ProductSelector.vue'
import AuthorizationStatus from '../authorization-status/AuthorizationStatus.vue'
import PermissionButton from '../permission/PermissionButton.vue'
import { customerSelectorManifest } from '../customer-selector/manifest'
import { productSelectorManifest } from '../product-selector/manifest'
import { authorizationStatusManifest } from '../authorization-status/manifest'
import { permissionButtonManifest } from '../permission/manifest'

export interface RegistryEntry {
  component: Component
  manifest: ComponentManifest
}

/**
 * 组件注册表。页面定义 / AI 只允许引用这里注册的组件名，
 * 而不是自由 import 任意组件。这是「控制 AI 选择自由度」的落点。
 */
export const componentRegistry: Record<string, RegistryEntry> = {
  CustomerSelector: { component: CustomerSelector, manifest: customerSelectorManifest },
  ProductSelector: { component: ProductSelector, manifest: productSelectorManifest },
  AuthorizationStatus: { component: AuthorizationStatus, manifest: authorizationStatusManifest },
  PermissionButton: { component: PermissionButton, manifest: permissionButtonManifest }
}

export function getManifest(name: string): ComponentManifest | undefined {
  return componentRegistry[name]?.manifest
}

export function listManifests(): ComponentManifest[] {
  return Object.values(componentRegistry).map((e) => e.manifest)
}

/**
 * 校验某组件的 props（供 AI/DSL 在进入代码前拦截非法参数）。
 * 返回 zod SafeParseReturn；success=false 时 error.issues 可直接反馈给 AI。
 */
export function validateProps(name: string, props: unknown) {
  const manifest = getManifest(name)
  if (!manifest) {
    return { success: false as const, error: `未注册的组件：${name}` }
  }
  const result = manifest.propsSchema.safeParse(props)
  return result.success
    ? { success: true as const, data: result.data }
    : { success: false as const, error: result.error.issues }
}
