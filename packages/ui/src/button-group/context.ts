import type { ComputedRef, InjectionKey } from 'vue'

export const buttonGroupKey: InjectionKey<ComputedRef<'horizontal' | 'vertical'>> = Symbol('polaris-button-group')
