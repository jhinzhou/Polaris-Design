import { computed, inject, type ComputedRef, type InjectionKey } from 'vue'
import { zhCN } from './zh-cn'
import type { PolarisLocale } from './types'

export const polarisLocaleKey: InjectionKey<ComputedRef<PolarisLocale>> = Symbol('polaris-locale')

const defaultLocale = computed(() => zhCN)

/** Returns the nearest ConfigProvider locale, or zh-CN for backwards compatibility. */
export function useLocale(): ComputedRef<PolarisLocale> {
  return inject(polarisLocaleKey, defaultLocale)
}
