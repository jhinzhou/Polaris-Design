import type { PartialTheme, Theme, ThemeTokens } from './types'

/** 以 base 为基准，深合并一个 PartialTheme（用于配置页增量修改 / 导入合并）。 */
export function mergeTheme(base: Theme, patch: PartialTheme): Theme {
  const tokens = { ...base.tokens }
  if (patch.tokens) {
    for (const group of Object.keys(patch.tokens) as (keyof ThemeTokens)[]) {
      const patchGroup = patch.tokens[group]
      if (patchGroup) {
        // 逐组浅合并；用 Object.assign 到浅拷贝上，避免联合类型下标写入报错。
        tokens[group] = Object.assign({}, base.tokens[group], patchGroup) as never
      }
    }
  }
  return {
    name: patch.name ?? base.name,
    mode: patch.mode ?? base.mode,
    density: patch.density ?? base.density,
    radiusLevel: patch.radiusLevel ?? base.radiusLevel,
    tokens
  }
}

/** 深拷贝一个主题，避免运行时状态污染原始默认主题。 */
export function cloneTheme(theme: Theme): Theme {
  return structuredClone(theme)
}
