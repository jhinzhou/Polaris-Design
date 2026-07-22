import { inject, provide, type InjectionKey, type Ref } from 'vue'

/** 当前用户权限码集合。应用根部 providePermissions 注入，组件按需消费。 */
const KEY: InjectionKey<Ref<Set<string>> | Set<string>> = Symbol('polaris-permissions')

export function providePermissions(perms: Ref<Set<string>> | Set<string>) {
  provide(KEY, perms)
}

export function useHasPermission() {
  const perms = inject(KEY, null)
  return (code?: string): boolean => {
    if (!code) return true
    if (!perms) return false
    const set = 'value' in perms ? perms.value : perms
    return set.has(code)
  }
}
