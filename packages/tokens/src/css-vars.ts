import type { Density, RadiusLevel, Theme } from './types'

/** CSS 变量前缀。组件样式统一使用 var(--polaris-xxx)。 */
export const PREFIX = '--polaris'

/** 密度 → 表格行高/控件高度的缩放系数。 */
const DENSITY_SCALE: Record<Density, number> = {
  compact: 0.875,
  default: 1,
  comfortable: 1.125
}

/** 圆角等级 → 缩放系数（none 直接归零）。 */
const RADIUS_SCALE: Record<RadiusLevel, number> = {
  none: 0,
  small: 0.5,
  medium: 1,
  large: 1.6
}

const px = (n: number) => `${Math.round(n)}px`

/**
 * 将一个 Theme 展平为 { '--polaris-xxx': value } 映射。
 * 这是「结构化 Token 对象」→「运行时可注入 CSS 变量」的唯一转换点。
 */
export function themeToCssVars(theme: Theme): Record<string, string> {
  const { colors, typography, spacing, radius, component } = theme.tokens
  const d = DENSITY_SCALE[theme.density]
  const r = RADIUS_SCALE[theme.radiusLevel]
  const vars: Record<string, string> = {}

  for (const [k, v] of Object.entries(colors)) vars[`${PREFIX}-color-${kebab(k)}`] = v

  vars[`${PREFIX}-font-family`] = typography.fontFamily
  vars[`${PREFIX}-font-size-base`] = px(typography.fontSizeBase)
  vars[`${PREFIX}-font-size-sm`] = px(typography.fontSizeBase - 2)
  vars[`${PREFIX}-font-size-lg`] = px(typography.fontSizeBase + 2)
  vars[`${PREFIX}-font-weight-normal`] = String(typography.fontWeightNormal)
  vars[`${PREFIX}-font-weight-medium`] = String(typography.fontWeightMedium)
  vars[`${PREFIX}-font-weight-bold`] = String(typography.fontWeightBold)
  vars[`${PREFIX}-line-height-base`] = String(typography.lineHeightBase)

  for (const [k, v] of Object.entries(spacing)) vars[`${PREFIX}-spacing-${k}`] = px(v)
  for (const [k, v] of Object.entries(radius)) vars[`${PREFIX}-radius-${k}`] = px(v * r)

  vars[`${PREFIX}-button-height`] = px(component.buttonHeight * d)
  vars[`${PREFIX}-input-height`] = px(component.inputHeight * d)
  vars[`${PREFIX}-table-row-height`] = px(component.tableRowHeight * d)
  vars[`${PREFIX}-dialog-radius`] = px(component.dialogRadius * r)
  return vars
}

function kebab(s: string): string {
  return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}
