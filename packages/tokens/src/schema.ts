import { z } from 'zod'

/** 十六进制颜色（#RGB / #RRGGBB / #RRGGBBAA），主题配置页与 AI 导入的第一道校验。 */
const hexColor = z
  .string()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, '必须是合法的十六进制颜色，如 #2468F2')

const positive = z.number().positive()

export const colorTokensSchema = z.object({
  primary: hexColor,
  success: hexColor,
  warning: hexColor,
  danger: hexColor,
  info: hexColor,
  background: hexColor,
  surface: hexColor,
  textPrimary: hexColor,
  textSecondary: hexColor,
  textPlaceholder: hexColor,
  border: hexColor
})

export const typographyTokensSchema = z.object({
  fontFamily: z.string().min(1),
  fontSizeBase: positive,
  fontWeightNormal: positive,
  fontWeightMedium: positive,
  fontWeightBold: positive,
  lineHeightBase: positive
})

export const spacingTokensSchema = z.object({
  xs: positive,
  sm: positive,
  md: positive,
  lg: positive,
  xl: positive
})

export const radiusTokensSchema = z.object({
  sm: z.number().nonnegative(),
  md: z.number().nonnegative(),
  lg: z.number().nonnegative()
})

export const componentTokensSchema = z.object({
  buttonHeight: positive,
  inputHeight: positive,
  tableRowHeight: positive,
  dialogRadius: z.number().nonnegative()
})

export const themeTokensSchema = z.object({
  colors: colorTokensSchema,
  typography: typographyTokensSchema,
  spacing: spacingTokensSchema,
  radius: radiusTokensSchema,
  component: componentTokensSchema
})

export const themeSchema = z.object({
  name: z.string().min(1),
  mode: z.enum(['light', 'dark']),
  density: z.enum(['compact', 'default', 'comfortable']),
  radiusLevel: z.enum(['none', 'small', 'medium', 'large']),
  tokens: themeTokensSchema
})

/** 安全解析任意来源（AI / 导入文件）的主题对象。返回 zod SafeParseReturn。 */
export function parseTheme(input: unknown) {
  return themeSchema.safeParse(input)
}
