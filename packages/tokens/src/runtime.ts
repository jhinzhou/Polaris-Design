import { themeToCssVars } from './css-vars'
import { cloneTheme, mergeTheme } from './merge'
import { defaultTheme } from './themes/default-theme'
import type { PartialTheme, Theme } from './types'

export interface ThemeRuntime {
  /** 当前生效主题（只读快照）。 */
  readonly current: Theme
  /** 用一个完整主题替换并应用到 DOM。 */
  apply(theme: Theme): void
  /** 在当前主题上增量修改并应用（配置页实时预览用）。 */
  patch(patch: PartialTheme): void
  /** 恢复为默认主题。 */
  reset(): void
  /** 订阅主题变更，返回取消订阅函数。 */
  subscribe(fn: (theme: Theme) => void): () => void
}

export interface RuntimeOptions {
  /** CSS 变量注入目标，默认 document.documentElement。 */
  target?: HTMLElement
  /** 初始主题，默认 defaultTheme。 */
  initial?: Theme
}

/**
 * 创建主题运行时。应用侧只需 createThemeRuntime().apply(theme)，
 * 组件全部通过 CSS 变量响应，无需重新渲染。
 */
export function createThemeRuntime(options: RuntimeOptions = {}): ThemeRuntime {
  const target = options.target ?? document.documentElement
  let current = cloneTheme(options.initial ?? defaultTheme)
  const listeners = new Set<(t: Theme) => void>()

  function inject(theme: Theme) {
    const vars = themeToCssVars(theme)
    for (const [k, v] of Object.entries(vars)) target.style.setProperty(k, v)
    target.setAttribute('data-polaris-theme', theme.mode)
    target.setAttribute('data-polaris-density', theme.density)
    current = theme
    listeners.forEach((fn) => fn(theme))
  }

  inject(current)

  return {
    get current() {
      return current
    },
    apply: (theme) => inject(cloneTheme(theme)),
    patch: (patch) => inject(mergeTheme(current, patch)),
    reset: () => inject(cloneTheme(defaultTheme)),
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    }
  }
}
