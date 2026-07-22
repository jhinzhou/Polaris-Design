/**
 * Design Tokens 类型定义 —— 整个视觉系统的唯一真相来源。
 * 组件只能消费这里派生出的 CSS Variables，禁止写死任何具体值。
 */

export type ThemeMode = 'light' | 'dark'
export type Density = 'compact' | 'default' | 'comfortable'
export type RadiusLevel = 'none' | 'small' | 'medium' | 'large'

export interface ColorTokens {
  primary: string
  success: string
  warning: string
  danger: string
  info: string
  background: string
  surface: string
  textPrimary: string
  textSecondary: string
  textPlaceholder: string
  border: string
}

export interface TypographyTokens {
  fontFamily: string
  fontSizeBase: number
  fontWeightNormal: number
  fontWeightMedium: number
  fontWeightBold: number
  lineHeightBase: number
}

export interface SpacingTokens {
  xs: number
  sm: number
  md: number
  lg: number
  xl: number
}

export interface RadiusTokens {
  sm: number
  md: number
  lg: number
}

export interface ComponentTokens {
  buttonHeight: number
  inputHeight: number
  tableRowHeight: number
  dialogRadius: number
}

/** 完整主题令牌。这是可被序列化为 JSON、导入导出、被 AI 读取的结构化契约。 */
export interface ThemeTokens {
  colors: ColorTokens
  typography: TypographyTokens
  spacing: SpacingTokens
  radius: RadiusTokens
  component: ComponentTokens
}

/** 主题元信息 + 令牌，即最终保存/导出的完整主题对象。 */
export interface Theme {
  name: string
  mode: ThemeMode
  density: Density
  radiusLevel: RadiusLevel
  tokens: ThemeTokens
}

/** 部分主题（用于配置页增量修改 / 导入合并）。 */
export type PartialTheme = {
  name?: string
  mode?: ThemeMode
  density?: Density
  radiusLevel?: RadiusLevel
  tokens?: {
    [K in keyof ThemeTokens]?: Partial<ThemeTokens[K]>
  }
}
